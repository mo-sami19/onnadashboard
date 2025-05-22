import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { store } from "./lib/store";

// Layout
import DashboardLayout from "./components/layout/DashboardLayout";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/auth/LoginPage";
import CategoriesListPage from "./pages/categories/CategoriesListPage";
import CategoryFormPage from "./pages/categories/CategoryFormPage";
import ColorFormPage from "./pages/colors/ColorFormPage";
import ColorsListPage from "./pages/colors/ColorsListPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import OrdersListPage from "./pages/orders/OrdersListPage";
import ProductFormPage from "./pages/products/ProductFormPage";
import ProductsListPage from "./pages/products/ProductsListPage";
import PromotionFormPage from "./pages/promotions/PromotionFormPage";
import PromotionsListPage from "./pages/promotions/PromotionsListPage";
import PasswordChangePage from "./pages/settings/PasswordChangePage";

// Components
import ProtectedRoute from "./components/auth/ProtectedRoute";

// Initialize React Query client
const queryClient = new QueryClient();

const App = () => (
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Protected routes */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<DashboardPage />} />
              <Route path="orders" element={<OrdersListPage />} />
              <Route path="products" element={<ProductsListPage />} />
              <Route path="products/new" element={<ProductFormPage />} />
              <Route path="products/:id/edit" element={<ProductFormPage />} />
              <Route path="categories" element={<CategoriesListPage />} />
              <Route path="categories/new" element={<CategoryFormPage />} />
              <Route
                path="categories/:id/edit"
                element={<CategoryFormPage />}
              />
              <Route path="colors" element={<ColorsListPage />} />
              <Route path="colors/new" element={<ColorFormPage />} />
              <Route path="colors/:id/edit" element={<ColorFormPage />} />
              <Route path="promotions" element={<PromotionsListPage />} />
              <Route path="promotions/new" element={<PromotionFormPage />} />
              <Route
                path="promotions/:id/edit"
                element={<PromotionFormPage />}
              />
              <Route
                path="settings/password"
                element={<PasswordChangePage />}
              />
            </Route>

            {/* Catch-all route for 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </Provider>
);

export default App;
