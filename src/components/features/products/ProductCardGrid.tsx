import React from 'react';
import { DollarSign, Archive } from 'lucide-react';
import { Product } from '../../../types/product';
import { ProductsEmptyState } from '../../ui/EmptyState';

interface ProductCardGridProps {
  products: Product[];
  hasActiveFilters?: boolean;
  onClearFilters?: () => void;
}

/**
 * Mobile-optimized card grid for products
 * Visible only on mobile (<768px), hidden on desktop/tablet
 * Displays same data as ProductTable in card format
 * 
 * @example
 * <ProductCardGrid products={displayedProducts} />
 */
export const ProductCardGrid: React.FC<ProductCardGridProps> = ({ 
  products,
  hasActiveFilters = false,
  onClearFilters,
}) => {
  if (products.length === 0) {
    return (
      <div className="md:hidden bg-white rounded-lg shadow-sm border border-gray-200">
        <ProductsEmptyState
          hasActiveFilters={hasActiveFilters}
          onClearFilters={onClearFilters || (() => {})}
        />
      </div>
    );
  }

  return (
    <div className="md:hidden grid grid-cols-1 gap-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
        >
          {/* Product Name */}
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-base font-semibold text-gray-900 flex-1">
              {product.name}
            </h3>
          </div>

          {/* Category Badge */}
          <div className="mb-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {product.category}
            </span>
          </div>

          {/* Product Details */}
          <div className="space-y-2">
            {/* Price */}
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-gray-400" />
              <span className="text-gray-500 font-medium">Price:</span>
              <span className="text-gray-900 font-semibold ml-auto">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 text-sm">
              <Archive className="w-4 h-4 text-gray-400" />
              <span className="text-gray-500 font-medium">Stock:</span>
              <span 
                className={`ml-auto font-semibold ${
                  product.stock < 20 
                    ? 'text-red-600' 
                    : 'text-gray-900'
                }`}
              >
                {product.stock} units
              </span>
            </div>
          </div>

          {/* Low Stock Warning */}
          {product.stock < 20 && (
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-xs text-red-600 font-medium">
                ⚠️ Low stock alert
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

