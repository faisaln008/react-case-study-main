import { useState, useMemo, useCallback } from 'react';
import { SortConfig } from '../types/product';

/**
 * Custom hook for handling multi-type sorting (string/number)
 * Provides sort state management and sorted data computation
 * 
 * @param data - Array of items to sort
 * @param initialSort - Initial sort configuration
 * @returns Sorted data, sort config, and handler function
 * 
 * @example
 * const { sortedData, sortConfig, handleSort } = useSort(products, { key: 'name', direction: 'asc' });
 */
export function useSort<T>(
  data: T[],
  initialSort: SortConfig<T> = { key: null, direction: null }
) {
  const [sortConfig, setSortConfig] = useState<SortConfig<T>>(initialSort);

  /**
   * Handles sort column clicks - cycles through: asc -> desc -> null
   */
  const handleSort = useCallback((key: keyof T) => {
    setSortConfig((prevConfig) => {
      // Clicking same column: cycle through asc -> desc -> null
      if (prevConfig.key === key) {
        if (prevConfig.direction === 'asc') {
          return { key, direction: 'desc' };
        } else if (prevConfig.direction === 'desc') {
          return { key: null, direction: null };
        }
      }
      // Clicking new column: start with ascending
      return { key, direction: 'asc' };
    });
  }, []);

  /**
   * Memoized sorted data - only recalculates when data or sort config changes
   */
  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) {
      return data;
    }

    const sorted = [...data].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof T];
      const bValue = b[sortConfig.key as keyof T];

      // Handle null/undefined values
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;

      // Type-specific comparison
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        // Case-insensitive string comparison
        return aValue.toLowerCase().localeCompare(bValue.toLowerCase());
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return aValue - bValue;
      }

      // Fallback: convert to string
      return String(aValue).localeCompare(String(bValue));
    });

    // Reverse if descending
    return sortConfig.direction === 'desc' ? sorted.reverse() : sorted;
  }, [data, sortConfig]);

  return {
    sortedData,
    sortConfig,
    handleSort,
    setSortConfig, // Expose for direct state updates (e.g., URL restoration)
  };
}

