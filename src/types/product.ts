/**
 * Product data structure from products.json
 */
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

/**
 * Sort configuration for column-based sorting
 */
export interface SortConfig<T = any> {
  key: keyof T | null;
  direction: 'asc' | 'desc' | null;
}

/**
 * Filter state for product filtering
 */
export interface FilterState {
  category: string;
  searchTerm?: string;
}

/**
 * Pagination state
 */
export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
}

/**
 * Product filters hook return type
 */
export interface UseProductFiltersReturn {
  // Data
  displayedProducts: Product[];
  allProducts: Product[];
  categories: string[];
  
  // Filter state
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  
  // Sort state
  sortConfig: SortConfig<Product>;
  handleSort: (key: keyof Product) => void;
  
  // Pagination state
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  
  // Computed values
  startIndex: number;
  endIndex: number;
  filteredCount: number;
  totalCount: number;
}

