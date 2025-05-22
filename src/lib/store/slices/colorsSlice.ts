import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define types for color data
export interface Color {
  id: string;
  name: string;
  hexCode: string;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

interface ColorsState {
  items: Color[];
  selectedColor: Color | null;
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

const initialState: ColorsState = {
  items: [],
  selectedColor: null,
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

// Define the color data type for create operation
export type CreateColorData = Omit<Color, "id" | "createdAt" | "updatedAt">;

// Async thunk for fetching colors
export const fetchColors = createAsyncThunk(
  "colors/fetchColors",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { colors: ColorsState };
      const { currentPage, itemsPerPage, filters } = state.colors;

      // Dummy data for testing
      const dummyColors: Color[] = [
        {
          id: "1",
          name: "Red",
          hexCode: "#FF0000",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Blue",
          hexCode: "#0000FF",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "3",
          name: "Green",
          hexCode: "#00FF00",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "4",
          name: "Yellow",
          hexCode: "#FFFF00",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "5",
          name: "Purple",
          hexCode: "#800080",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "6",
          name: "Orange",
          hexCode: "#FFA500",
          status: "inactive",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "7",
          name: "Black",
          hexCode: "#000000",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "8",
          name: "White",
          hexCode: "#FFFFFF",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      // Filter by search term
      let filteredColors = [...dummyColors];
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredColors = filteredColors.filter(
          (color) =>
            color.name.toLowerCase().includes(searchLower) ||
            color.hexCode.toLowerCase().includes(searchLower)
        );
      }

      // Filter by status
      if (filters.status !== "all") {
        filteredColors = filteredColors.filter(
          (color) => color.status === filters.status
        );
      }

      // Sort
      filteredColors.sort((a, b) => {
        const aValue = a[filters.sortBy as keyof Color];
        const bValue = b[filters.sortBy as keyof Color];

        if (typeof aValue === "string" && typeof bValue === "string") {
          return filters.sortOrder === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }

        return 0;
      });

      // Paginate
      const startIndex = (currentPage - 1) * itemsPerPage;
      const paginatedColors = filteredColors.slice(
        startIndex,
        startIndex + itemsPerPage
      );

      return {
        items: paginatedColors,
        totalItems: filteredColors.length,
      };

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.get("/colors", {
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
        error.response?.data?.message || "Failed to fetch colors"
      );
    }
  }
);

export const fetchColorById = createAsyncThunk(
  "colors/fetchColorById",
  async (id: string, { rejectWithValue }) => {
    try {
      // Dummy data for testing
      const dummyColors: Color[] = [
        {
          id: "1",
          name: "Red",
          hexCode: "#FF0000",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Blue",
          hexCode: "#0000FF",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "3",
          name: "Green",
          hexCode: "#00FF00",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "4",
          name: "Yellow",
          hexCode: "#FFFF00",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "5",
          name: "Purple",
          hexCode: "#800080",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "6",
          name: "Orange",
          hexCode: "#FFA500",
          status: "inactive",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "7",
          name: "Black",
          hexCode: "#000000",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "8",
          name: "White",
          hexCode: "#FFFFFF",
          status: "active",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      const color = dummyColors.find((col) => col.id === id);

      if (!color) {
        throw new Error("Color not found");
      }

      return color;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.get(`/colors/${id}`);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch color"
      );
    }
  }
);

export const createColor = createAsyncThunk(
  "colors/createColor",
  async (
    colorData: Omit<Color, "id" | "createdAt" | "updatedAt">,
    { rejectWithValue }
  ) => {
    try {
      // Dummy implementation for testing
      const newColor: Color = {
        ...colorData,
        id: Math.random().toString(36).substring(2, 9), // Generate a random ID
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      return newColor;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.post("/colors", colorData);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create color"
      );
    }
  }
);

export const updateColor = createAsyncThunk(
  "colors/updateColor",
  async (
    { id, colorData }: { id: string; colorData: Partial<Color> },
    { getState, rejectWithValue }
  ) => {
    try {
      // Get current colors from state
      const state = getState() as { colors: ColorsState };
      const { items } = state.colors;

      // Find the color to update
      const existingColor = items.find((col) => col.id === id);

      if (!existingColor) {
        throw new Error("Color not found");
      }

      // Create updated color
      const updatedColor: Color = {
        ...existingColor,
        ...colorData,
        updatedAt: new Date().toISOString(),
      };

      return updatedColor;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.put(`/colors/${id}`, colorData);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update color"
      );
    }
  }
);

export const deleteColor = createAsyncThunk(
  "colors/deleteColor",
  async (id: string, { rejectWithValue }) => {
    try {
      // For dummy implementation, just return the ID
      return id;

      // Uncomment this when ready to use the real API
      /*
      await axios.delete(`/colors/${id}`);
      return id;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete color"
      );
    }
  }
);

export const colorsSlice = createSlice({
  name: "colors",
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
    clearSelectedColor: (state) => {
      state.selectedColor = null;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.currentPage = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch colors
      .addCase(fetchColors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchColors.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || action.payload;
        state.totalItems = action.payload.totalItems || action.payload.length;
      })
      .addCase(fetchColors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch color by ID
      .addCase(fetchColorById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchColorById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedColor = action.payload;
      })
      .addCase(fetchColorById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create color
      .addCase(createColor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createColor.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createColor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update color
      .addCase(updateColor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateColor.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedColor = action.payload;
        // Update the item in the list if it exists
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateColor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Delete color
      .addCase(deleteColor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteColor.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item.id !== action.payload);
        if (state.selectedColor && state.selectedColor.id === action.payload) {
          state.selectedColor = null;
        }
      })
      .addCase(deleteColor.rejected, (state, action) => {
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
  clearSelectedColor,
  clearFilters,
} = colorsSlice.actions;

export default colorsSlice.reducer;
