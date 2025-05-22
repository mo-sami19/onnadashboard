
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  fetchProductById,
  createProduct,
  updateProduct,
  Product,
} from '@/lib/store/slices/productsSlice';
import { fetchCategories } from '@/lib/store/slices/categoriesSlice';
import { fetchColors } from '@/lib/store/slices/colorsSlice';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/lib/store/hooks';
import { ProductFormCard } from './components/ProductFormCard';
import { ProductFormValues } from './components/ProductForm';

const ProductFormPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { id: productId } = useParams<{ id: string }>();
  const [submitting, setSubmitting] = useState(false);
  
  // Fetch categories and colors from Redux store
  const { items: categories, loading: categoriesLoading } = useAppSelector((state) => state.categories);
  const { items: colors, loading: colorsLoading } = useAppSelector((state) => state.colors);
  const { selectedProduct, loading: productLoading, error: productError } = useAppSelector((state) => state.products);
  
  // Load product data if editing
  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchColors());
    
    if (productId) {
      dispatch(fetchProductById(productId));
    }
  }, [dispatch, productId]);
  
  // Handle form submission
  const handleSubmit = async (data: ProductFormValues) => {
    try {
      setSubmitting(true);
      
      // Create the product data with required fields
      const productData = {
        name: data.name,
        description: data.description,
        sku: data.sku,
        price: data.price,
        stock: data.stock,
        status: data.status as 'active' | 'inactive',
        categoryId: data.categoryId,
        colors: data.colors,
        images: [] // Add empty images array to satisfy the type requirements
      };
      
      if (productId) {
        // Update existing product
        await dispatch(updateProduct({
          id: productId,
          productData,
        }));
        toast.success('Product updated successfully');
      } else {
        // Create new product
        await dispatch(createProduct(productData));
        toast.success('Product created successfully');
      }
      
      // Navigate back to products list
      navigate('/products');
    } catch (error) {
      console.error('Failed to save product:', error);
      toast.error('Failed to save product');
    } finally {
      setSubmitting(false);
    }
  };
  
  // Conditionally render the title based on whether we're editing or creating
  const title = productId ? 'Edit Product' : 'Create New Product';
  const description = productId ? 'Edit the product details.' : 'Create a new product.';
  
  if (productLoading || categoriesLoading || colorsLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        <Loader2 className="mr-2 h-8 w-8 animate-spin" />
        Loading...
      </div>
    );
  }
  
  if (productError) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background p-4">
        Error: {productError}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <ProductFormCard
          title={title}
          description={description}
          product={selectedProduct}
          categories={categories}
          colors={colors}
          isSubmitting={submitting}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
};

export default ProductFormPage;
