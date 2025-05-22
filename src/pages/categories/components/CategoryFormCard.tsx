import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Category } from "@/lib/store/slices/categoriesSlice";
import { CategoryForm, CategoryFormValues } from "./CategoryForm";

type CategoryFormCardProps = {
  title: string;
  description: string;
  category: Category | null;
  categories: Category[];
  isSubmitting: boolean;
  onSubmit: (data: CategoryFormValues) => void;
};

export const CategoryFormCard = ({
  title,
  description,
  category,
  categories,
  isSubmitting,
  onSubmit,
}: CategoryFormCardProps) => {
  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <CategoryForm
          category={category}
          categories={categories}
          isSubmitting={isSubmitting}
          onSubmit={onSubmit}
        />
      </CardContent>
    </Card>
  );
};
