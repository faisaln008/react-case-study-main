import React, { useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

/**
 * Reusable pagination controls component
 * Displays page numbers with first/prev/next/last navigation
 * Implements ellipsis for large page counts
 * Fully keyboard accessible with ARIA labels and announcements
 * 
 * @example
 * <PaginationControls 
 *   currentPage={3} 
 *   totalPages={10} 
 *   onPageChange={setPage} 
 * />
 */
export const PaginationControls: React.FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) => {
  // Ref for screen reader announcements
  const announcementRef = useRef<HTMLDivElement>(null);
  const previousPageRef = useRef<number>(currentPage);

  /**
   * Announce page changes to screen readers
   */
  useEffect(() => {
    if (previousPageRef.current !== currentPage && announcementRef.current) {
      announcementRef.current.textContent = `Page ${currentPage} of ${totalPages}`;
      previousPageRef.current = currentPage;
    }
  }, [currentPage, totalPages]);
  /**
   * Generate page numbers to display with ellipsis logic
   * Shows: [1] ... [current-1] [current] [current+1] ... [last]
   */
  const getPageNumbers = (): (number | 'ellipsis')[] => {
    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: (number | 'ellipsis')[] = [];
    
    // Always show first page
    pages.push(1);

    if (currentPage > 3) {
      pages.push('ellipsis');
    }

    // Show current page and neighbors
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push('ellipsis');
    }

    // Always show last page
    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <nav
      className={`flex items-center justify-center gap-2 ${className}`}
      role="navigation"
      aria-label="Pagination navigation"
    >
      {/* Screen reader announcements for page changes */}
      <div
        ref={announcementRef}
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      />

      {/* First Page Button */}
      <button
        type="button"
        onClick={() => onPageChange(1)}
        disabled={isFirstPage}
        tabIndex={isFirstPage ? -1 : 0}
        className="flex items-center justify-center w-9 h-9 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={isFirstPage ? "First page (current)" : "Go to first page"}
        aria-disabled={isFirstPage}
      >
        <ChevronsLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Previous Page Button */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={isFirstPage}
        tabIndex={isFirstPage ? -1 : 0}
        className="flex items-center justify-center w-9 h-9 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={isFirstPage ? "Previous page (unavailable)" : `Go to previous page, page ${currentPage - 1}`}
        aria-disabled={isFirstPage}
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Page Numbers */}
      <div className="hidden sm:flex items-center gap-1" role="list">
        {pageNumbers.map((page, index) => {
          if (page === 'ellipsis') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="flex items-center justify-center w-9 h-9 text-gray-500"
                aria-hidden="true"
              >
                ...
              </span>
            );
          }

          const isActive = page === currentPage;
          
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              tabIndex={isActive ? -1 : 0}
              disabled={isActive}
              className={`flex items-center justify-center w-9 h-9 text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                isActive
                  ? 'bg-blue-600 text-white cursor-default'
                  : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
              }`}
              aria-label={isActive ? `Page ${page} (current)` : `Go to page ${page}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* Mobile: Show current page indicator */}
      <div 
        className="sm:hidden flex items-center justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        Page {currentPage} of {totalPages}
      </div>

      {/* Next Page Button */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={isLastPage}
        tabIndex={isLastPage ? -1 : 0}
        className="flex items-center justify-center w-9 h-9 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={isLastPage ? "Next page (unavailable)" : `Go to next page, page ${currentPage + 1}`}
        aria-disabled={isLastPage}
      >
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>

      {/* Last Page Button */}
      <button
        type="button"
        onClick={() => onPageChange(totalPages)}
        disabled={isLastPage}
        tabIndex={isLastPage ? -1 : 0}
        className="flex items-center justify-center w-9 h-9 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label={isLastPage ? "Last page (current)" : `Go to last page, page ${totalPages}`}
        aria-disabled={isLastPage}
      >
        <ChevronsRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </nav>
  );
};

