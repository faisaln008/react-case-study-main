import React, { useRef, useEffect } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Product, SortConfig } from '../../../types/product';
import { ProductsEmptyState } from '../../ui/EmptyState';

interface ProductTableProps {
  products: Product[];
  sortConfig: SortConfig<Product>;
  onSort: (key: keyof Product) => void;
  hasActiveFilters?: boolean;
  onClearFilters?: () => void;
}

/**
 * Desktop/Tablet product table with sortable columns
 * Hidden on mobile (<768px), replaced by ProductCardGrid
 * Fully accessible with aria-sort attributes and keyboard navigation
 * 
 * @example
 * <ProductTable 
 *   products={displayedProducts} 
 *   sortConfig={sortConfig}
 *   onSort={handleSort} 
 * />
 */
export const ProductTable: React.FC<ProductTableProps> = ({
  products,
  sortConfig,
  onSort,
  hasActiveFilters = false,
  onClearFilters,
}) => {
  // Ref for screen reader announcements
  const announcementRef = useRef<HTMLDivElement>(null);

  /**
   * Column configuration (defined before useEffect)
   */
  const columns: {
    key: keyof Product;
    label: string;
    align?: 'left' | 'right';
    format?: (value: any) => string;
  }[] = [
    { 
      key: 'name', 
      label: 'Product Name',
    },
    { 
      key: 'category', 
      label: 'Category',
    },
    { 
      key: 'price', 
      label: 'Price',
      align: 'right',
      format: (value: number) => `$${value.toFixed(2)}`,
    },
    { 
      key: 'stock', 
      label: 'Stock',
      align: 'right',
      format: (value: number) => `${value} units`,
    },
  ];

  /**
   * Announce sort changes to screen readers
   */
  useEffect(() => {
    if (sortConfig.key && sortConfig.direction && announcementRef.current) {
      const direction = sortConfig.direction === 'asc' ? 'ascending' : 'descending';
      const columnLabel = columns.find(col => col.key === sortConfig.key)?.label;
      announcementRef.current.textContent = `Table sorted by ${columnLabel}, ${direction}`;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortConfig.key, sortConfig.direction]);

  /**
   * Get sort indicator icon for a column
   */
  const getSortIcon = (columnKey: keyof Product) => {
    if (sortConfig.key !== columnKey) {
      return <ArrowUpDown className="w-4 h-4 opacity-50" />;
    }
    
    return sortConfig.direction === 'asc' 
      ? <ArrowUp className="w-4 h-4" />
      : <ArrowDown className="w-4 h-4" />;
  };

  /**
   * Get aria-sort attribute value for accessibility
   */
  const getAriaSortValue = (columnKey: keyof Product): 'ascending' | 'descending' | 'none' | undefined => {
    if (sortConfig.key !== columnKey || !sortConfig.direction) {
      return 'none';
    }
    return sortConfig.direction === 'asc' ? 'ascending' : 'descending';
  };

  /**
   * Get descriptive aria-label for sort button including current state
   */
  const getSortAriaLabel = (columnKey: keyof Product, columnLabel: string): string => {
    if (sortConfig.key !== columnKey || !sortConfig.direction) {
      return `Sort by ${columnLabel}`;
    }
    
    const currentDirection = sortConfig.direction === 'asc' ? 'ascending' : 'descending';
    const nextAction = sortConfig.direction === 'asc' 
      ? 'Click to sort descending' 
      : 'Click to remove sort';
    
    return `${columnLabel}, currently sorted ${currentDirection}. ${nextAction}`;
  };

  /**
   * Handle keyboard events for sort buttons (Enter and Space)
   */
  const handleSortKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    columnKey: keyof Product
  ) => {
    // Trigger sort on Enter or Space key
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSort(columnKey);
    }
  };

  return (
    <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Screen reader announcements for sort changes */}
      <div
        ref={announcementRef}
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      />
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${
                    column.align === 'right' ? 'text-right' : 'text-left'
                  }`}
                  aria-sort={getAriaSortValue(column.key)}
                >
                  <button
                    type="button"
                    onClick={() => onSort(column.key)}
                    onKeyDown={(e) => handleSortKeyDown(e, column.key)}
                    tabIndex={0}
                    className="flex items-center gap-2 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-50 rounded px-2 py-1 -mx-2 -my-1 focus:text-gray-900 group w-full"
                    aria-label={getSortAriaLabel(column.key, column.label)}
                  >
                    <span className={column.align === 'right' ? 'ml-auto' : ''}>
                      {column.label}
                    </span>
                    <span className="group-hover:opacity-100 transition-opacity">
                      {getSortIcon(column.key)}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {products.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-0">
                  <ProductsEmptyState
                    hasActiveFilters={hasActiveFilters}
                    onClearFilters={onClearFilters || (() => {})}
                  />
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {columns.map((column) => {
                    const value = product[column.key];
                    const displayValue = column.format ? column.format(value) : value;

                    return (
                      <td
                        key={column.key}
                        className={`px-6 py-4 whitespace-nowrap text-sm ${
                          column.align === 'right' ? 'text-right' : 'text-left'
                        }`}
                      >
                        {column.key === 'name' ? (
                          <div className="font-medium text-gray-900">
                            {displayValue}
                          </div>
                        ) : column.key === 'category' ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {displayValue}
                          </span>
                        ) : column.key === 'stock' ? (
                          <span className={`${
                            product.stock < 20 
                              ? 'text-red-600 font-medium' 
                              : 'text-gray-900'
                          }`}>
                            {displayValue}
                          </span>
                        ) : (
                          <span className="text-gray-900">{displayValue}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

