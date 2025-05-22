import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Mock user data for dummy login
const MOCK_USERS = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    password: "Admin123#123",
    role: "admin",
  },
  {
    id: "2",
    name: "Regular User",
    email: "user@example.com",
    password: "user123",
    role: "user",
  },
];

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

// Helper to persist auth state in localStorage
const saveAuthState = (token: string | null, user: User | null) => {
  if (token && user) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  } else {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};

// Get initial state from localStorage
const getInitialState = (): AuthState => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        return {
          user,
          token,
          isAuthenticated: true,
          loading: false,
          error: null,
        };
      } catch (e) {
        // Invalid user JSON in localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
  }

  return {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: true, // Start with loading true to prevent flash of login screen
    error: null,
  };
};

// Async thunks
export const login = createAsyncThunk(
  "auth/login",
  async (
    {
      email,
      password,
      rememberMe,
    }: { email: string; password: string; rememberMe: boolean },
    { rejectWithValue }
  ) => {
    try {
      // For dummy login, simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Find user with matching credentials
      const user = MOCK_USERS.find(
        (u) => u.email === email && u.password === password
      );

      if (!user) {
        return rejectWithValue("Invalid email or password");
      }

      // Create a dummy token
      const token = `dummy-jwt-token-${user.id}-${Date.now()}`;

      // Return user data (without password) and token
      const { password: _, ...userWithoutPassword } = user;

      return {
        user: userWithoutPassword,
        token,
        rememberMe,
      };
    } catch (error: any) {
      return rejectWithValue(error.message || "Login failed");
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300));
  } finally {
    // Clear localStorage regardless of API response
    saveAuthState(null, null);
  }
});

export const changePassword = createAsyncThunk(
  "auth/changePassword",
  async (
    {
      currentPassword,
      newPassword,
    }: { currentPassword: string; newPassword: string },
    { rejectWithValue }
  ) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));
      return true;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Password change failed"
      );
    }
  }
);

// Auth slice
const authSlice = createSlice({
  name: "auth",
  initialState: getInitialState(),
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    checkAuthStatus: (state) => {
      state.loading = true;
      const token = localStorage.getItem("token");
      const userStr = localStorage.getItem("user");

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          state.user = user;
          state.token = token;
          state.isAuthenticated = true;
        } catch (e) {
          state.isAuthenticated = false;
          state.user = null;
          state.token = null;
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
      } else {
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
      }
      state.loading = false;
    },
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        login.fulfilled,
        (
          state,
          action: PayloadAction<{
            user: User;
            token: string;
            rememberMe: boolean;
          }>
        ) => {
          state.loading = false;
          state.user = action.payload.user;
          state.token = action.payload.token;
          state.isAuthenticated = true;
          state.error = null;

          // Always save to localStorage for session persistence
          // The rememberMe flag will be used for long-term persistence in the future
          saveAuthState(action.payload.token, action.payload.user);
        }
      )
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
      })

      // Change Password
      .addCase(changePassword.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const { clearError, checkAuthStatus, setAuthLoading } =
  authSlice.actions;

export default authSlice.reducer;
