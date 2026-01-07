import { useState, useMemo, useEffect, useCallback } from 'react';
import { PaginationState } from '../types/product';

/**
 * Custom hook for pagination logic
 * Handles page bounds, item slicing, and automatic page resets
 * 
 * @param totalItems - Total number of items to paginate
 * @param initialItemsPerPage - Initial items per page (default: 10)
 * @returns Pagination state and control functions
 * 
 * @example
 * const { currentPage, totalPages, paginatedIndices, goToPage } = usePagination(100, 10);
 */
export function usePagination(
  totalItems: number,
  initialItemsPerPage: number = 10
) {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(initialItemsPerPage);

  /**
   * Calculate pagination metadata
   */
  const paginationState: PaginationState = useMemo(() => {
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
    const safePage = Math.min(currentPage, totalPages);
    const startIndex = (safePage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

    return {
      currentPage: safePage,
      itemsPerPage,
      totalItems,
      totalPages,
      startIndex,
      endIndex,
    };
  }, [currentPage, itemsPerPage, totalItems]);

  /**
   * Reset to page 1 when total items changes (e.g., after filtering)
   */
  useEffect(() => {
    if (currentPage > paginationState.totalPages) {
      setCurrentPage(1);
    }
  }, [totalItems, paginationState.totalPages, currentPage]);

  /**
   * Navigate to specific page (with bounds checking)
   */
  const goToPage = useCallback((page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, paginationState.totalPages)));
  }, [paginationState.totalPages]);

  /**
   * Go to next page
   */
  const goToNextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  /**
   * Go to previous page
   */
  const goToPreviousPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  /**
   * Change items per page and reset to page 1
   */
  const changeItemsPerPage = useCallback((items: number) => {
    setItemsPerPage(items);
    setCurrentPage(1);
  }, []);

  /**
   * Reset pagination to initial state
   */
  const resetPagination = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    // State
    currentPage: paginationState.currentPage,
    itemsPerPage: paginationState.itemsPerPage,
    totalPages: paginationState.totalPages,
    totalItems: paginationState.totalItems,
    startIndex: paginationState.startIndex,
    endIndex: paginationState.endIndex,
    
    // Actions
    goToPage,
    goToNextPage,
    goToPreviousPage,
    setItemsPerPage: changeItemsPerPage,
    resetPagination,
  };
}

