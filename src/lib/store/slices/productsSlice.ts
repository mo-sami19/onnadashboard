
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from '../../api/axios';

// Define types for our product data
export interface Product {
  id: string;
  name: string;
  description: string;
  sku: string;
  price: number;
  stock: number;
  status: 'active' | 'inactive';
  categoryId: string;
  colors: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

interface ProductsState {
  items: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  error: string | null;
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  filters: {
    search: string;
    categoryId: string | null;
    status: 'all' | 'active' | 'inactive';
    sortBy: string;
    sortOrder: 'asc' | 'desc';
  };
}

const initialState: ProductsState = {
  items: [],
  selectedProduct: null,
  loading: false,
  error: null,
  totalItems: 0,
  currentPage: 1,
  itemsPerPage: 10,
  filters: {
    search: '',
    categoryId: null,
    status: 'all',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
};

// Define the product data type for create operation
export type CreateProductData = Omit<Product, 'id' | 'createdAt' | 'updatedAt'>;

// Async thunks for product operations
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { products: ProductsState };
      const { currentPage, itemsPerPage, filters } = state.products;
      
      const response = await axios.get('/products', {
        params: {
          page: currentPage,
          limit: itemsPerPage,
          search: filters.search,
          categoryId: filters.categoryId,
          status: filters.status !== 'all' ? filters.status : undefined,
          sortBy: filters.sortBy,
          sortOrder: filters.sortOrder,
        },
      });
      
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch products');
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/products/${id}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch product');
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData: CreateProductData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/products', productData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create product');
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async (
    { id, productData }: { id: string; productData: Partial<Product> },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.put(`/products/${id}`, productData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update product');
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id: string, { rejectWithValue }) => {
    try {
      await axios.delete(`/products/${id}`);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete product');
    }
  }
);

export const uploadProductImage = createAsyncThunk(
  'products/uploadImage',
  async (
    { id, formData }: { id: string; formData: FormData },
    { rejectWithValue }
  ) => {
    try {
      const response = await axios.post(`/products/${id}/images`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return {
        productId: id,
        images: response.data.images,
      };
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to upload images');
    }
  }
);

// Products slice
const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setItemsPerPage: (state, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload;
      state.currentPage = 1; // Reset to first page when changing items per page
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
      state.currentPage = 1; // Reset to first page when changing search
    },
    setCategoryFilter: (state, action: PayloadAction<string | null>) => {
      state.filters.categoryId = action.payload;
      state.currentPage = 1;
    },
    setStatusFilter: (state, action: PayloadAction<'all' | 'active' | 'inactive'>) => {
      state.filters.status = action.payload;
      state.currentPage = 1;
    },
    setSortBy: (state, action: PayloadAction<{ sortBy: string; sortOrder: 'asc' | 'desc' }>) => {
      state.filters.sortBy = action.payload.sortBy;
      state.filters.sortOrder = action.payload.sortOrder;
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.currentPage = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.totalItems = action.payload.totalItems;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Fetch product by ID
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Create product
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        if (state.items.length > state.itemsPerPage) {
          state.items.pop();
        }
        state.totalItems += 1;
      })
      
      // Update product
      .addCase(updateProduct.fulfilled, (state, action) => {
        const updatedProduct = action.payload;
        const index = state.items.findIndex((p) => p.id === updatedProduct.id);
        
        if (index !== -1) {
          state.items[index] = updatedProduct;
        }
        
        if (state.selectedProduct?.id === updatedProduct.id) {
          state.selectedProduct = updatedProduct;
        }
      })
      
      // Delete product
      .addCase(deleteProduct.fulfilled, (state, action) => {
        const deletedId = action.payload;
        state.items = state.items.filter((product) => product.id !== deletedId);
        state.totalItems -= 1;
        
        if (state.selectedProduct?.id === deletedId) {
          state.selectedProduct = null;
        }
      })
      
      // Upload product image
      .addCase(uploadProductImage.fulfilled, (state, action) => {
        const { productId, images } = action.payload;
        const product = state.items.find((p) => p.id === productId);
        
        if (product) {
          product.images = images;
        }
        
        if (state.selectedProduct?.id === productId) {
          state.selectedProduct.images = images;
        }
      });
  },
});

export const {
  setCurrentPage,
  setItemsPerPage,
  setSearch,
  setCategoryFilter,
  setStatusFilter,
  setSortBy,
  clearSelectedProduct,
  clearFilters,
} = productsSlice.actions;

export default productsSlice.reducer;
