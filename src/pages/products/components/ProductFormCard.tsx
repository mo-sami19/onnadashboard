
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductForm, ProductFormValues } from './ProductForm';
import { Color } from '@/lib/store/slices/colorsSlice';
import { Category } from '@/lib/store/slices/categoriesSlice';
import { Product } from '@/lib/store/slices/productsSlice';

type ProductFormCardProps = {
  title: string;
  description: string;
  product: Product | null;
  categories: Category[];
  colors: Color[];
  isSubmitting: boolean;
  onSubmit: (data: ProductFormValues) => void;
}

export const ProductFormCard = ({
  title,
  description,
  product,
  categories,
  colors,
  isSubmitting,
  onSubmit
}: ProductFormCardProps) => {
  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <ProductForm
          product={product}
          categories={categories}
          colors={colors}
          isSubmitting={isSubmitting}
          onSubmit={onSubmit}
        />
      </CardContent>
    </Card>
  );
};
