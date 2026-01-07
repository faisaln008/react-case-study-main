import React from 'react';
import { Package } from 'lucide-react';

interface ProductStatsProps {
  startIndex: number;
  endIndex: number;
  filteredCount: number;
  totalCount: number;
  className?: string;
}

/**
 * Product statistics display component
 * Shows "Showing X-Y of Z products" with icon
 * 
 * @example
 * <ProductStats 
 *   startIndex={0}
 *   endIndex={10}
 *   filteredCount={50}
 *   totalCount={100}
 * />
 */
export const ProductStats: React.FC<ProductStatsProps> = ({
  startIndex,
  endIndex,
  filteredCount,
  totalCount,
  className = '',
}) => {
  const displayStart = filteredCount > 0 ? startIndex + 1 : 0;
  const displayEnd = endIndex;

  return (
    <div className={`flex items-center gap-2 text-sm text-gray-600 ${className}`}>
      <Package className="w-4 h-4" />
      <span>
        Showing{' '}
        <span className="font-medium text-gray-900">
          {displayStart}-{displayEnd}
        </span>{' '}
        of{' '}
        <span className="font-medium text-gray-900">{filteredCount}</span>
        {filteredCount !== totalCount && (
          <span className="text-gray-500">
            {' '}(filtered from {totalCount} total)
          </span>
        )}
      </span>
    </div>
  );
};

