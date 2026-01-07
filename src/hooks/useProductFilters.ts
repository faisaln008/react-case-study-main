import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Product, UseProductFiltersReturn, SortConfig } from '../types/product';
import { useSort } from './useSort';
import { usePagination } from './usePagination';

/**
 * Parse URL search parameters into state object
 */
function parseUrlParams() {
  if (typeof window === 'undefined') {
    return {
      category: 'all',
      sortKey: null,
      sortDir: null,
      page: 1,
    };
  }

  const params = new URLSearchParams(window.location.search);
  return {
    category: params.get('category') || 'all',
    sortKey: params.get('sortKey') as keyof Product | null,
    sortDir: params.get('sortDir') as 'asc' | 'desc' | null,
    page: Math.max(1, parseInt(params.get('page') || '1', 10)),
  };
}

/**
 * Build URL from state parameters
 */
function buildUrl(
  category: string,
  sortConfig: SortConfig<Product>,
  page: number
): string {
  const params = new URLSearchParams();
  
  if (category !== 'all') {
    params.set('category', category);
  }
  
  if (sortConfig.key && sortConfig.direction) {
    params.set('sortKey', sortConfig.key as string);
    params.set('sortDir', sortConfig.direction);
  }
  
  if (page > 1) {
    params.set('page', page.toString());
  }

  return params.toString() 
    ? `${window.location.pathname}?${params.toString()}`
    : window.location.pathname;
}

/**
 * Orchestrator hook that combines filtering, sorting, and pagination
 * Handles bidirectional URL sync with browser back/forward navigation
 * 
 * Features:
 * - Syncs state to URL search params (state → URL)
 * - Syncs URL to state on browser back/forward (URL → state)
 * - Creates shareable links with preserved state
 * - Supports browser history navigation
 * 
 * @param products - Array of all products
 * @param itemsPerPage - Items per page (default: 10)
 * @returns Complete product filters state and controls
 * 
 * @example
 * const {
 *   displayedProducts,
 *   selectedCategory,
 *   setSelectedCategory,
 *   handleSort,
 *   currentPage,
 *   totalPages
 * } = useProductFilters(productsData);
 */
export function useProductFilters(
  products: Product[],
  itemsPerPage: number = 10
): UseProductFiltersReturn {
  // Flag to prevent infinite loops when syncing URL → state
  const isRestoringFromUrl = useRef(false);
  
  // Initialize state from URL params
  const initialParams = useMemo(() => parseUrlParams(), []);
  
  // Manage category state
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialParams.category
  );

  /**
   * Extract unique categories from products
   */
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(products.map((p) => p.category))
    ).sort();
    return ['all', ...uniqueCategories];
  }, [products]);

  /**
   * Step 1: Filter products by category
   * Memoized to prevent recalculation on every render
   */
  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') {
      return products;
    }
    return products.filter((product) => product.category === selectedCategory);
  }, [products, selectedCategory]);

  /**
   * Step 2: Sort filtered products using useSort hook
   * Initialize with URL params for correct starting state
   */
  const { sortedData, sortConfig, handleSort, setSortConfig } = useSort<Product>(
    filteredProducts,
    { key: initialParams.sortKey, direction: initialParams.sortDir }
  );

  /**
   * Step 3: Paginate sorted products
   * Initialize page from URL params
   */
  const pagination = usePagination(sortedData.length, itemsPerPage);

  // Override initial page if URL param exists
  useEffect(() => {
    if (initialParams.page !== 1 && initialParams.page <= pagination.totalPages) {
      pagination.goToPage(initialParams.page);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  /**
   * Step 4: Slice paginated data for display
   */
  const displayedProducts = useMemo(() => {
    return sortedData.slice(pagination.startIndex, pagination.endIndex);
  }, [sortedData, pagination.startIndex, pagination.endIndex]);

  /**
   * Reset pagination when filters or sort changes
   * Skip during URL restoration to preserve page from URL
   */
  useEffect(() => {
    if (!isRestoringFromUrl.current) {
      pagination.resetPagination();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, sortConfig.key, sortConfig.direction]);

  /**
   * Sync state → URL (when state changes, update URL)
   * Uses replaceState to avoid cluttering browser history
   * Skips during URL restoration to prevent infinite loops
   */
  useEffect(() => {
    if (typeof window === 'undefined' || isRestoringFromUrl.current) {
      return;
    }

    const newUrl = buildUrl(
      selectedCategory,
      sortConfig,
      pagination.currentPage
    );
    
    // Use replaceState for normal updates (no new history entry)
    // Store state in history for potential future use
    window.history.replaceState({ 
      category: selectedCategory,
      sortKey: sortConfig.key,
      sortDir: sortConfig.direction,
      page: pagination.currentPage,
    }, '', newUrl);
  }, [selectedCategory, sortConfig.key, sortConfig.direction, pagination.currentPage]);

  /**
   * Sync URL → state (when user navigates via back/forward buttons)
   * Listens for popstate events and updates state from URL params
   */
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      // Set flag to prevent state→URL sync during restoration
      isRestoringFromUrl.current = true;

      const params = parseUrlParams();

      // Restore all state from URL
      setSelectedCategory(params.category);
      
      setSortConfig({
        key: params.sortKey,
        direction: params.sortDir,
      });

      pagination.goToPage(params.page);

      // Reset flag after state updates complete
      // Use setTimeout to ensure state updates have been queued
      setTimeout(() => {
        isRestoringFromUrl.current = false;
      }, 0);
    };

    // Listen for browser back/forward navigation
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [pagination, setSortConfig]);

  /**
   * Category change handler that resets pagination
   */
  const handleCategoryChange = useCallback((category: string) => {
    setSelectedCategory(category);
  }, []);

  return {
    // Data
    displayedProducts,
    allProducts: products,
    categories,
    
    // Filter state
    selectedCategory,
    setSelectedCategory: handleCategoryChange,
    
    // Sort state
    sortConfig,
    handleSort,
    
    // Pagination state
    currentPage: pagination.currentPage,
    totalPages: pagination.totalPages,
    itemsPerPage: pagination.itemsPerPage,
    setCurrentPage: pagination.goToPage,
    setItemsPerPage: pagination.setItemsPerPage,
    
    // Computed values
    startIndex: pagination.startIndex,
    endIndex: pagination.endIndex,
    filteredCount: sortedData.length,
    totalCount: products.length,
  };
}

