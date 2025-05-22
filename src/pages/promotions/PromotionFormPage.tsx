import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { RootState } from "@/lib/store";
import {
  clearSelectedPromotion,
  fetchPromotionById,
} from "@/lib/store/slices/promotionsSlice";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { PromotionForm } from "./components/PromotionForm";

const PromotionFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedPromotion, loading } = useSelector(
    (state: RootState) => state.promotions
  );
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // If we have an ID, we're editing an existing promotion
    if (id) {
      setIsEditing(true);
      dispatch(fetchPromotionById(id) as any);
    } else {
      // Clear any previously selected promotion when creating a new one
      dispatch(clearSelectedPromotion());
      setIsEditing(false);
    }

    // Cleanup on unmount
    return () => {
      dispatch(clearSelectedPromotion());
    };
  }, [dispatch, id]);

  return (
    <div className="space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate("/promotions")}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-2xl font-bold tracking-tight">
          {isEditing ? "Edit Promotion" : "Create Promotion"}
        </h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            {isEditing ? "Edit Promotion Details" : "New Promotion"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isEditing && loading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <PromotionForm
              promotion={isEditing ? selectedPromotion : null}
              isEditing={isEditing}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PromotionFormPage;