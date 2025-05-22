
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define promotion types
export type PromotionType =
  | "buyXGetY"
  | "promoCode"
  | "percentDiscount"
  | "fixedDiscount";
export type PromotionStatus = "active" | "inactive" | "scheduled" | "expired";

// Interface for Buy X Get Y promotion
export interface BuyXGetYPromotion {
  buyQuantity: number;
  getQuantity: number;
  applicableProductIds?: string[];
  applicableCategoryIds?: string[];
}

// Interface for Promo Code promotion
export interface PromoCodePromotion {
  code: string;
  usageLimit?: number;
  usageCount: number;
  minPurchaseAmount?: number;
  maxDiscountAmount?: number;
}

// Interface for Percent Discount promotion
export interface PercentDiscountPromotion {
  percentOff: number;
  maxDiscountAmount?: number;
}

// Interface for Fixed Discount promotion
export interface FixedDiscountPromotion {
  amountOff: number;
}

// Main Promotion interface
export interface Promotion {
  id: string;
  name: string;
  description?: string;
  type: PromotionType;
  status: PromotionStatus;
  startDate: string;
  endDate?: string;
  discountValue: number;
  buyXGetY?: BuyXGetYPromotion;
  promoCode?: PromoCodePromotion;
  percentDiscount?: PercentDiscountPromotion;
  fixedDiscount?: FixedDiscountPromotion;
  applicableProductIds?: string[];
  applicableCategoryIds?: string[];
  createdAt: string;
  updatedAt: string;
}

// State interface
export interface PromotionsState {
  items: Promotion[];
  selectedPromotion: Promotion | null;
  loading: boolean;
  error: string | null;
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  filters: {
    search: string;
    status: string;
    type: string;
    sortBy: keyof Promotion;
    sortOrder: "asc" | "desc";
  };
}

const initialState: PromotionsState = {
  items: [],
  selectedPromotion: null,
  loading: false,
  error: null,
  totalItems: 0,
  currentPage: 1,
  itemsPerPage: 10,
  filters: {
    search: "",
    status: "all",
    type: "all",
    sortBy: "createdAt",
    sortOrder: "desc",
  },
};

// Async thunk for fetching promotions
export const fetchPromotions = createAsyncThunk(
  "promotions/fetchPromotions",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { promotions: PromotionsState };
      const { currentPage, itemsPerPage, filters } = state.promotions;

      // Dummy data for testing
      const dummyPromotions: Promotion[] = [
        {
          id: "1",
          name: "Summer Sale - Buy 2 Get 1",
          description: "Buy 2 items, get 1 free",
          type: "buyXGetY",
          status: "active",
          startDate: "2023-06-01T00:00:00Z",
          endDate: "2023-08-31T23:59:59Z",
          discountValue: 100, // 100% off for the free item
          buyXGetY: {
            buyQuantity: 2,
            getQuantity: 1,
            applicableCategoryIds: ["1", "4"], // Electronics and Clothing categories
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Welcome10",
          description: "10% off your first purchase",
          type: "promoCode",
          status: "active",
          startDate: "2023-01-01T00:00:00Z",
          discountValue: 10, // 10% off
          promoCode: {
            code: "WELCOME10",
            usageLimit: 1,
            usageCount: 0,
            minPurchaseAmount: 50,
          },
          percentDiscount: {
            percentOff: 10,
            maxDiscountAmount: 100,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "3",
          name: "Flash Sale",
          description: "25% off all products",
          type: "percentDiscount",
          status: "scheduled",
          startDate: "2023-09-15T00:00:00Z",
          endDate: "2023-09-17T23:59:59Z",
          discountValue: 25, // 25% off
          percentDiscount: {
            percentOff: 25,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "4",
          name: "$20 Off",
          description: "$20 off on orders over $100",
          type: "fixedDiscount",
          status: "active",
          startDate: "2023-07-01T00:00:00Z",
          endDate: "2023-12-31T23:59:59Z",
          discountValue: 20, // $20 off
          fixedDiscount: {
            amountOff: 20,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "5",
          name: "SUMMER2023",
          description: "Summer promo code for 15% off",
          type: "promoCode",
          status: "expired",
          startDate: "2023-06-01T00:00:00Z",
          endDate: "2023-08-31T23:59:59Z",
          discountValue: 15, // 15% off
          promoCode: {
            code: "SUMMER2023",
            usageLimit: 100,
            usageCount: 87,
          },
          percentDiscount: {
            percentOff: 15,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      // Filter by search term
      let filteredPromotions = [...dummyPromotions];
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredPromotions = filteredPromotions.filter(
          (promotion) =>
            promotion.name.toLowerCase().includes(searchLower) ||
            (promotion.description &&
              promotion.description.toLowerCase().includes(searchLower)) ||
            (promotion.promoCode &&
              promotion.promoCode.code.toLowerCase().includes(searchLower))
        );
      }

      // Filter by status
      if (filters.status !== "all") {
        filteredPromotions = filteredPromotions.filter(
          (promotion) => promotion.status === filters.status
        );
      }

      // Filter by type
      if (filters.type !== "all") {
        filteredPromotions = filteredPromotions.filter(
          (promotion) => promotion.type === filters.type
        );
      }

      // Sort
      filteredPromotions.sort((a, b) => {
        const aValue = a[filters.sortBy as keyof Promotion];
        const bValue = b[filters.sortBy as keyof Promotion];

        if (typeof aValue === "string" && typeof bValue === "string") {
          return filters.sortOrder === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }

        return 0;
      });

      // Paginate
      const startIndex = (currentPage - 1) * itemsPerPage;
      const paginatedPromotions = filteredPromotions.slice(
        startIndex,
        startIndex + itemsPerPage
      );

      return {
        items: paginatedPromotions,
        totalItems: filteredPromotions.length,
      };

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.get("/promotions", {
        params: {
          page: currentPage,
          limit: itemsPerPage,
          search: filters.search,
          status: filters.status !== "all" ? filters.status : undefined,
          type: filters.type !== "all" ? filters.type : undefined,
          sortBy: filters.sortBy,
          sortOrder: filters.sortOrder,
        },
      });

      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch promotions"
      );
    }
  }
);

// Async thunk for fetching a promotion by ID
export const fetchPromotionById = createAsyncThunk(
  "promotions/fetchPromotionById",
  async (id: string, { rejectWithValue }) => {
    try {
      // Dummy data for testing
      const dummyPromotions: Promotion[] = [
        {
          id: "1",
          name: "Summer Sale - Buy 2 Get 1",
          description: "Buy 2 items, get 1 free",
          type: "buyXGetY",
          status: "active",
          startDate: "2023-06-01T00:00:00Z",
          endDate: "2023-08-31T23:59:59Z",
          discountValue: 100, // 100% off for the free item
          buyXGetY: {
            buyQuantity: 2,
            getQuantity: 1,
            applicableCategoryIds: ["1", "4"], // Electronics and Clothing categories
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Welcome10",
          description: "10% off your first purchase",
          type: "promoCode",
          status: "active",
          startDate: "2023-01-01T00:00:00Z",
          discountValue: 10, // 10% off
          promoCode: {
            code: "WELCOME10",
            usageLimit: 1,
            usageCount: 0,
            minPurchaseAmount: 50,
          },
          percentDiscount: {
            percentOff: 10,
            maxDiscountAmount: 100,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "3",
          name: "Flash Sale",
          description: "25% off all products",
          type: "percentDiscount",
          status: "scheduled",
          startDate: "2023-09-15T00:00:00Z",
          endDate: "2023-09-17T23:59:59Z",
          discountValue: 25, // 25% off
          percentDiscount: {
            percentOff: 25,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "4",
          name: "$20 Off",
          description: "$20 off on orders over $100",
          type: "fixedDiscount",
          status: "active",
          startDate: "2023-07-01T00:00:00Z",
          endDate: "2023-12-31T23:59:59Z",
          discountValue: 20, // $20 off
          fixedDiscount: {
            amountOff: 20,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: "5",
          name: "SUMMER2023",
          description: "Summer promo code for 15% off",
          type: "promoCode",
          status: "expired",
          startDate: "2023-06-01T00:00:00Z",
          endDate: "2023-08-31T23:59:59Z",
          discountValue: 15, // 15% off
          promoCode: {
            code: "SUMMER2023",
            usageLimit: 100,
            usageCount: 87,
          },
          percentDiscount: {
            percentOff: 15,
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];

      const promotion = dummyPromotions.find((promo) => promo.id === id);

      if (!promotion) {
        throw new Error("Promotion not found");
      }

      return promotion;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.get(`/promotions/${id}`);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch promotion"
      );
    }
  }
);

// Async thunk for creating a promotion
export const createPromotion = createAsyncThunk(
  "promotions/createPromotion",
  async (
    promotionData: Omit<Promotion, "id" | "createdAt" | "updatedAt">,
    { rejectWithValue }
  ) => {
    try {
      // Dummy implementation for testing
      const newPromotion: Promotion = {
        ...promotionData,
        id: Math.random().toString(36).substring(2, 9), // Generate a random ID
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      return newPromotion;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.post("/promotions", promotionData);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create promotion"
      );
    }
  }
);

// Async thunk for updating a promotion
export const updatePromotion = createAsyncThunk(
  "promotions/updatePromotion",
  async (
    { id, promotionData }: { id: string; promotionData: Partial<Promotion> },
    { getState, rejectWithValue }
  ) => {
    try {
      // Get current promotions from state
      const state = getState() as { promotions: PromotionsState };
      const { items } = state.promotions;

      // Find the promotion to update
      const existingPromotion = items.find((promo) => promo.id === id);

      if (!existingPromotion) {
        throw new Error("Promotion not found");
      }

      // Create updated promotion
      const updatedPromotion: Promotion = {
        ...existingPromotion,
        ...promotionData,
        updatedAt: new Date().toISOString(),
      };

      return updatedPromotion;

      // Uncomment this when ready to use the real API
      /*
      const response = await axios.put(`/promotions/${id}`, promotionData);
      return response.data;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update promotion"
      );
    }
  }
);

// Async thunk for deleting a promotion
export const deletePromotion = createAsyncThunk(
  "promotions/deletePromotion",
  async (id: string, { rejectWithValue }) => {
    try {
      // For dummy implementation, just return the ID
      return id;

      // Uncomment this when ready to use the real API
      /*
      await axios.delete(`/promotions/${id}`);
      return id;
      */
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete promotion"
      );
    }
  }
);

const promotionsSlice = createSlice({
  name: "promotions",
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
      state.currentPage = 1; // Reset to first page when searching
    },
    setStatusFilter: (state, action: PayloadAction<string>) => {
      state.filters.status = action.payload;
      state.currentPage = 1; // Reset to first page when filtering
    },
    setTypeFilter: (state, action: PayloadAction<string>) => {
      state.filters.type = action.payload;
      state.currentPage = 1; // Reset to first page when filtering
    },
    setSortBy: (
      state,
      action: PayloadAction<{
        sortBy: keyof Promotion;
        sortOrder: "asc" | "desc";
      }>
    ) => {
      state.filters.sortBy = action.payload.sortBy;
      state.filters.sortOrder = action.payload.sortOrder;
    },
    clearSelectedPromotion: (state) => {
      state.selectedPromotion = null;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.currentPage = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchPromotions
      .addCase(fetchPromotions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPromotions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.totalItems = action.payload.totalItems;
      })
      .addCase(fetchPromotions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // fetchPromotionById
      .addCase(fetchPromotionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPromotionById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPromotion = action.payload;
      })
      .addCase(fetchPromotionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // createPromotion
      .addCase(createPromotion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPromotion.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
        state.totalItems += 1;
      })
      .addCase(createPromotion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // updatePromotion
      .addCase(updatePromotion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePromotion.fulfilled, (state, action) => {
        state.loading = false;
        // Update the selected promotion
        state.selectedPromotion = action.payload;
        // Update the item in the list if it exists
        const index = state.items.findIndex(
          (item) => item.id === action.payload.id
        );
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updatePromotion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // deletePromotion
      .addCase(deletePromotion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePromotion.fulfilled, (state, action) => {
        state.loading = false;
        // Remove the deleted promotion from the list
        state.items = state.items.filter((item) => item.id !== action.payload);
        state.totalItems -= 1;
        // Clear selected promotion if it matches the deleted one
        if (
          state.selectedPromotion &&
          state.selectedPromotion.id === action.payload
        ) {
          state.selectedPromotion = null;
        }
      })
      .addCase(deletePromotion.rejected, (state, action) => {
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
  setTypeFilter,
  setSortBy,
  clearSelectedPromotion,
  clearFilters,
} = promotionsSlice.actions;

export default promotionsSlice.reducer;
