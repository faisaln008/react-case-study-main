import React, { useCallback } from 'react';
import productsData from '../data/products.json';
import { Product } from '../types/product';
import { useProductFilters } from '../hooks/useProductFilters';
import { ProductTable } from '../components/features/products/ProductTable';
import { ProductCardGrid } from '../components/features/products/ProductCardGrid';
import { ProductFilters } from '../components/features/products/ProductFilters';
import { ProductStats } from '../components/features/products/ProductStats';
import { PaginationControls } from '../components/ui/PaginationControls';

/**
 * Products page component
 * Implements complete product management with:
 * - Category filtering
 * - Multi-column sorting (with visual indicators)
 * - Pagination with URL state persistence
 * - Responsive design (table for desktop, cards for mobile)
 * - Accessibility features (ARIA labels, keyboard navigation)
 * - Empty state with clear filters action
 */
const Products: React.FC = () => {
  // Cast JSON data to Product[] type
  const products = productsData as Product[];

  // Orchestrator hook handles all filtering, sorting, and pagination logic
  const {
    displayedProducts,
    categories,
    selectedCategory,
    setSelectedCategory,
    sortConfig,
    handleSort,
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    filteredCount,
    totalCount,
    setCurrentPage,
  } = useProductFilters(products, 10);

  /**
   * Determine if any filters are active
   */
  const hasActiveFilters = selectedCategory !== 'all' || sortConfig.key !== null;

  /**
   * Clear all filters and reset to default state
   */
  const handleClearFilters = useCallback(() => {
    // Reset category to 'all'
    setSelectedCategory('all');
    
    // Clear sort by cycling through until it's cleared
    // This works because handleSort cycles: none → asc → desc → none
    if (sortConfig.key) {
      const key = sortConfig.key;
      // Call handleSort twice to get to 'none' state
      // (asc → desc → none) or (desc → none)
      handleSort(key);
      setTimeout(() => handleSort(key), 10);
    }
  }, [setSelectedCategory, sortConfig.key, handleSort]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Products
        </h1>
        <p className="text-sm sm:text-base text-gray-600">
          Manage your product inventory
        </p>
      </div>

      {/* Filters */}
      <ProductFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        className="mb-6"
      />

      {/* Desktop/Tablet: Table View */}
      <ProductTable
        products={displayedProducts}
        sortConfig={sortConfig}
        onSort={handleSort}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />

      {/* Mobile: Card Grid View */}
      <ProductCardGrid 
        products={displayedProducts}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleClearFilters}
      />

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-6">
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}

      {/* Product Stats */}
      <ProductStats
        startIndex={startIndex}
        endIndex={endIndex}
        filteredCount={filteredCount}
        totalCount={totalCount}
        className="mt-4"
      />
    </div>
  );
};

export default Products;

