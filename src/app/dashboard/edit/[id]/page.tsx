import ProductForm from '@/components/products/product-form';
import { getProductById } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function EditProductPage({ params }: { params: { id: string } }) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Edit Product
        </h1>
        <p className="text-muted-foreground mt-1">
          Update the details for your product listing.
        </p>
      </div>
      <ProductForm product={product} />
    </div>
  );
}
