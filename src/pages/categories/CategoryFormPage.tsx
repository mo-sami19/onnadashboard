import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  createCategory,
  fetchCategories,
  fetchCategoryById,
  updateCategory,
} from "@/lib/store/slices/categoriesSlice";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { CategoryFormValues } from "./components/CategoryForm";
import { CategoryFormCard } from "./components/CategoryFormCard";

const CategoryFormPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { id: categoryId } = useParams<{ id: string }>();
  const [submitting, setSubmitting] = useState(false);

  // Fetch categories from Redux store
  const {
    items: categories,
    selectedCategory,
    loading: categoryLoading,
    error: categoryError,
  } = useAppSelector((state) => state.categories);

  // Load category data if editing
  useEffect(() => {
    dispatch(fetchCategories());

    if (categoryId) {
      dispatch(fetchCategoryById(categoryId));
    }
  }, [dispatch, categoryId]);

  // Handle form submission
  const handleSubmit = async (data: CategoryFormValues) => {
    try {
      setSubmitting(true);

      // Create the category data with required fields
      const categoryData = {
        name: data.name,
        description: data.description || "",
        parentId: data.parentId || null,
        status: data.status as "active" | "inactive",
      };

      if (categoryId) {
        // Update existing category
        await dispatch(
          updateCategory({
            id: categoryId,
            categoryData,
          })
        );
        toast.success("Category updated successfully");
      } else {
        // Create new category
        await dispatch(createCategory(categoryData));
        toast.success("Category created successfully");
      }

      // Navigate back to categories list
      navigate("/categories");
    } catch (error) {
      console.error("Failed to save category:", error);
      toast.error("Failed to save category");
    } finally {
      setSubmitting(false);
    }
  };

  // Conditionally render the title based on whether we're editing or creating
  const title = categoryId ? "Edit Category" : "Create New Category";
  const description = categoryId
    ? "Edit the category details."
    : "Create a new category.";

  if (categoryLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Loader2 className="mr-2 h-8 w-8 animate-spin" />
        Loading...
      </div>
    );
  }

  if (categoryError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        Error: {categoryError}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <CategoryFormCard
          title={title}
          description={description}
          category={categoryId ? selectedCategory : null}
          categories={categories}
          isSubmitting={submitting}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
};

export default CategoryFormPage;
