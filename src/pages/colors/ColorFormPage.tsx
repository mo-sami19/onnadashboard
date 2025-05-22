import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  clearSelectedColor,
  createColor,
  fetchColorById,
  updateColor,
} from "@/lib/store/slices/colorsSlice";
import { AlertCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ColorFormValues } from "./components/ColorForm";
import ColorFormCard from "./components/ColorFormCard";

const ColorFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { selectedColor, loading, error } = useAppSelector(
    (state) => state.colors
  );

  const isEditMode = Boolean(id);

  useEffect(() => {
    // If we're in edit mode, fetch the color data
    if (isEditMode && id) {
      dispatch(fetchColorById(id));
    }

    // Cleanup function to clear selected color when component unmounts
    return () => {
      dispatch(clearSelectedColor());
    };
  }, [dispatch, id, isEditMode]);

  const handleSubmit = async (data: ColorFormValues) => {
    setIsSubmitting(true);
    try {
      if (isEditMode && id) {
        await dispatch(updateColor({ id, ...data }));
        toast.success("Color updated successfully");
      } else {
        await dispatch(createColor(data));
        toast.success("Color created successfully");
      }
      navigate("/colors");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save color"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading && isEditMode) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="mr-2 h-6 w-6 animate-spin" />
        <span>Loading color data...</span>
      </div>
    );
  }

  if (error && isEditMode) {
    return (
      <Alert variant="destructive" className="max-w-2xl mx-auto mt-4">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          {error || "Failed to load color data. Please try again."}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <ColorFormCard
        title={isEditMode ? "Edit Color" : "Add New Color"}
        description={
          isEditMode ? "Update color information" : "Create a new color"
        }
        color={selectedColor}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ColorFormPage;
