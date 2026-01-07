import React from 'react';
import { PackageOpen, Filter, RefreshCw } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

/**
 * EmptyState component for displaying when no data is available
 * Shows helpful message and optional action button
 * 
 * @example
 * <EmptyState
 *   title="No products found"
 *   message="Try adjusting your filters"
 *   action={{ label: "Clear Filters", onClick: handleClear }}
 * />
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No results found',
  message = 'Try adjusting your search criteria',
  icon,
  action,
  className = '',
}) => {
  const defaultIcon = <PackageOpen className="w-16 h-16 text-gray-400" strokeWidth={1.5} />;

  return (
    <div 
      className={`flex flex-col items-center justify-center py-12 px-4 ${className}`}
      role="status"
      aria-live="polite"
    >
      {/* Icon */}
      <div className="mb-4" aria-hidden="true">
        {icon || defaultIcon}
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">
        {title}
      </h3>

      {/* Message */}
      <p className="text-sm text-gray-600 mb-6 text-center max-w-md">
        {message}
      </p>

      {/* Action Button */}
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          {action.label}
        </button>
      )}
    </div>
  );
};

/**
 * Specialized EmptyState for filtered products
 */
export const ProductsEmptyState: React.FC<{
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}> = ({ hasActiveFilters, onClearFilters }) => {
  if (hasActiveFilters) {
    return (
      <EmptyState
        icon={<Filter className="w-16 h-16 text-gray-400" strokeWidth={1.5} />}
        title="No products match your filters"
        message="Try selecting a different category or adjusting your sort options to see more results."
        action={{
          label: 'Clear All Filters',
          onClick: onClearFilters,
        }}
      />
    );
  }

  return (
    <EmptyState
      icon={<PackageOpen className="w-16 h-16 text-gray-400" strokeWidth={1.5} />}
      title="No products available"
      message="There are currently no products in the catalog. Check back later!"
    />
  );
};

