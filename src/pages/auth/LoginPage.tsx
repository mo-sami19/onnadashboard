import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RootState } from "@/lib/store";
import { useAppDispatch } from "@/lib/store/hooks";
import { clearError, login } from "@/lib/store/slices/authSlice";
import { yupResolver } from "@hookform/resolvers/yup";
import { Info, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as yup from "yup";

// Form validation schema
const loginSchema = yup.object({
  email: yup
    .string()
    .email("Valid email is required")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
  rememberMe: yup.boolean().default(false),
});

type LoginFormData = yup.InferType<typeof loginSchema>;

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  // Get auth state from Redux
  const { isAuthenticated, error } = useSelector(
    (state: RootState) => state.auth
  );

  // Initialize form with validation
  const form = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  // Clear any auth errors when component unmounts or when the error state changes
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  // Log authentication status for debugging
  useEffect(() => {
    console.log("Login Page Auth Status:", {
      isAuthenticated,
      from: location.state?.from,
    });
  }, [isAuthenticated, location.state]);

  // If user is already authenticated, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      // Get the redirect path from location state or default to dashboard
      const redirectTo = location.state?.from || "/dashboard";
      console.log("Redirecting to:", redirectTo);
      toast.success("Login successful");
      // Use replace: true to prevent back button from returning to login page
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, location.state]);

  const onSubmit = async (data: LoginFormData) => {
    try {
      setLoading(true);

      // Dispatch login action
      const resultAction = await dispatch(
        login({
          email: data.email,
          password: data.password,
          rememberMe: data.rememberMe,
        })
      );

      if (!login.fulfilled.match(resultAction)) {
        toast.error(
          "Login failed. Please check your credentials and try again."
        );
      }
      // Successful login handled by useEffect
    } catch (error) {
      console.error("Login error:", error);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fillAdminCredentials = () => {
    form.setValue("email", "admin@example.com");
    form.setValue("password", "Admin123#123");
  };

  const fillUserCredentials = () => {
    form.setValue("email", "user@example.com");
    form.setValue("password", "user123");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <Card>
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">
              <span className="text-primary">Accessories</span> Admin
            </CardTitle>
            <CardDescription>
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <Alert className="bg-muted/50">
              <Info className="h-4 w-4" />
              <AlertDescription className="text-xs">
                <div className="font-medium mb-1">Demo Credentials:</div>
                <div>
                  <strong>Admin:</strong> admin@example.com / Admin123#123
                </div>
                <div>
                  <strong>User:</strong> user@example.com / user123
                </div>
                <div className="mt-2 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={fillAdminCredentials}
                    type="button"
                  >
                    Use Admin
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={fillUserCredentials}
                    type="button"
                  >
                    Use User
                  </Button>
                </div>
              </AlertDescription>
            </Alert>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="example@company.com"
                          type="email"
                          autoComplete="email"
                          disabled={loading}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="••••••••"
                          type="password"
                          autoComplete="current-password"
                          disabled={loading}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="rememberMe"
                  render={({ field }) => (
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={loading}
                        />
                      </FormControl>
                      <FormLabel className="text-sm cursor-pointer">
                        Remember me
                      </FormLabel>
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Sign In
                </Button>
              </form>
            </Form>
          </CardContent>

          <CardFooter className="flex justify-center">
            <p className="text-sm text-muted-foreground">
              Forgot your password?{" "}
              <Button variant="link" className="h-auto p-0" disabled={loading}>
                Reset it
              </Button>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
