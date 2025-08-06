import ProductForm from '@/components/products/product-form';

export default function AddProductPage() {
  return (
    <div className="max-w-2xl mx-auto">
        <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">
                Add New Product
            </h1>
            <p className="text-muted-foreground mt-1">
                Fill in the details below to list a new product on Purchase Hub.
            </p>
        </div>
        <ProductForm />
    </div>
  );
}
