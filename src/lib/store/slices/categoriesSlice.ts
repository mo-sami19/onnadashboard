import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define types for category data
export interface Category {
  id: string;
  name: string;
  description?: string;
  parentId?: string | null;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

interface CategoriesState {
  items: Category[];
  selectedCategory: Category | null;
  loading: boolean;
  error: string | null;
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  filters: {
    search: string;
    status: "all" | "active" | "inactive";
    sortBy: string;
    sortOrder: "asc" | "desc";
  };
}

const initialState: CategoriesState = {
  items: [],
  selectedCategory: null,
  loading: false,
  error: null,
  totalItems: 0,
  currentPage: 1,
  itemsPerPage: 10,
  filters: {
    search: "",
    status: "all",
    sortBy: "name",
    sortOrder: "asc",
  },
};

// Define the category data type for create operation
export type CreateCategoryData = Omit<
  Category,
  "id" | "createdAt" | "updatedAt"
>;

// Async thunk for fetching categories
export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { categories: CategoriesState };
      const { currentPage, itemsPerPage, filters } = state.categories;

      // Dummy data for testing
      const dummyCategories: Category[] = [
        {
          id: "1",
          name: "Electronics",
          description: "Electronic devices and accessories",
          parentId: null,
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Smartphones",
          description: "Mobile phones and accessories",
          parentId: "1",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "3",
          name: "Laptops",
          description: "Portable computers",
          parentId: "1",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "4",
          name: "Clothing",
          description: "Apparel and fashion items",
          parentId: null,
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "5",
          name: "Men's Clothing",
          description: "Clothing for men",
          parentId: "4",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "6",
          name: "Women's Clothing",
          description: "Clothing for women",
          parentId: "4",
          status: "inactive",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      // Filter by search term
      let filteredCategories = [...dummyCategories];
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredCategories = filteredCategories.filter(
          (category) =>
            category.name.toLowerCase().includes(searchLower) ||
            (category.description &&
              category.description.toLowerCase().includes(searchLower))
        );
      }

      // Filter by status
      if (filters.status !== "all") {
        filteredCategories = filteredCategories.filter(
          (category) => category.status === filters.status
        );
      }

      // Sort
      filteredCategories.sort((a, b) => {
        const aValue = a[filters.sortBy as keyof Category];
        const bValue = b[filters.sortBy as keyof Category];

        if (typeof aValue === "string" && typeof bValue === "string") {
          return filters.sortOrder === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }

        return 0;
      });

      // Paginate
      const startIndex = (currentPage - 1) * itemsPerPage;
      const paginatedCategories = filteredCategories.slice(
        startIndex,
        startIndex + itemsPerPage
      );

      return {
        items: paginatedCategories,
        totalItems: filteredCategories.length,
      };

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.get("/categories", {
        params: {
          page: currentPage,
          limit: itemsPerPage,
          search: filters.search,
          status: filters.status !== "all" ? filters.status : undefined,
          sortBy: filters.sortBy,
          sortOrder: filters.sortOrder,
        },
      });

      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch categories"
      );
    }
  }
);

export const fetchCategoryById = createAsyncThunk(
  "categories/fetchCategoryById",
  async (id: string, { rejectWithValue }) => {
    try {
      // Dummy data for testing
      const dummyCategories: Category[] = [
        {
          id: "1",
          name: "Electronics",
          description: "Electronic devices and accessories",
          parentId: null,
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Smartphones",
          description: "Mobile phones and accessories",
          parentId: "1",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "3",
          name: "Laptops",
          description: "Portable computers",
          parentId: "1",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "4",
          name: "Clothing",
          description: "Apparel and fashion items",
          parentId: null,
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "5",
          name: "Men's Clothing",
          description: "Clothing for men",
          parentId: "4",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "6",
          name: "Women's Clothing",
          description: "Clothing for women",
          parentId: "4",
          status: "inactive",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      const category = dummyCategories.find((cat) => cat.id === id);

      if (!category) {
        throw new Error("Category not found");
      }

      return category;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.get(`/categories/${id}`);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch category"
      );
    }
  }
);

export const createCategory = createAsyncThunk(
  "categories/createCategory",
  async (
    categoryData: Omit<Category, "id" | "createdAt" | "updatedAt">,
    { rejectWithValue }
  ) => {
    try {
      // Dummy implementation for testing
      const newCategory: Category = {
        ...categoryData,
        id: Math.random().toString(36).substring(2, 9), // Generate a random ID
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      return newCategory;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.post("/categories", categoryData);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create category"
      );
    }
  }
);

export const updateCategory = createAsyncThunk(
  "categories/updateCategory",
  async (
    { id, categoryData }: { id: string; categoryData: Partial<Category> },
    { getState, rejectWithValue }
  ) => {
    try {
      // Get current categories from state
      const state = getState() as { categories: CategoriesState };
      const { items } = state.categories;

      // Find the category to update
      const existingCategory = items.find((cat) => cat.id === id);

      if (!existingCategory) {
        throw new Error("Category not found");
      }

      // Create updated category
      const updatedCategory: Category = {
        ...existingCategory,
        ...categoryData,
        updatedAt: new Date().toISOString(),
      };

      return updatedCategory;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.put(`/categories/${id}`, categoryData);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update category"
      );
    }
  }
);

export const deleteCategory = createAsyncThunk(
  "categories/deleteCategory",
  async (id: string, { rejectWithValue }) => {
    try {
      // For dummy implementation, just return the ID
      return id;

      // Uncomment this when ready to use the real API
      /*
      await axios.delete(`/categories/${id}`);
      return id;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete category"
      );
    }
  }
);

export const categoriesSlice = createSlice({
  name: "categories",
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
    setStatusFilter: (
      state,
      action: PayloadAction<"all" | "active" | "inactive">
    ) => {
      state.filters.status = action.payload;
      state.currentPage = 1;
    },
    setSortBy: (
      state,
      action: PayloadAction<{ sortBy: string; sortOrder: "asc" | "desc" }>
    ) => {
      state.filters.sortBy = action.payload.sortBy;
      state.filters.sortOrder = action.payload.sortOrder;
    },
    clearSelectedCategory: (state) => {
      state.selectedCategory = null;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.currentPage = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch categories
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || action.payload;
        state.totalItems = action.payload.totalItems || action.payload.length;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch category by ID
      .addCase(fetchCategoryById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCategoryById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCategory = action.payload;
      })
      .addCase(fetchCategoryById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create category
      .addCase(createCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update category
      .addCase(updateCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedCategory = action.payload;
        // Update the item in the list if it exists
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Delete category
      .addCase(deleteCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item.id !== action.payload);
        if (
          state.selectedCategory &&
          state.selectedCategory.id === action.payload
        ) {
          state.selectedCategory = null;
        }
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setCurrentPage,
  setItemsPerPage,
  setSearch,
  setStatusFilter,
  setSortBy,
  clearSelectedCategory,
  clearFilters,
} = categoriesSlice.actions;

export default categoriesSlice.reducer;
