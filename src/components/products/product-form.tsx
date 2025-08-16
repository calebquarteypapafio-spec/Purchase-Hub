
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Product } from '@/types';
import { useForm, Controller } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { addProduct, updateProduct } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/auth-context';
import Image from 'next/image';
import { UploadCloud } from 'lucide-react';

interface ProductFormProps {
  product?: Product;
}

type FormData = Omit<Product, 'id' | 'seller'>;

export default function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const { user } = useAuth();
  const { toast } = useToast();
  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      name: product?.name || '',
      category: product?.category || '',
      price: product?.price || 0,
      keyFeatures: product?.keyFeatures || '',
      description: product?.description || '',
      image: product?.image || '',
    },
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(product?.image || null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setImagePreview(dataUri);
        setValue('image', dataUri);
      };
      reader.readAsDataURL(file);
    }
  };


  const onSubmit = (data: FormData) => {
    if (!user) {
        toast({
            title: "Authentication Error",
            description: "You must be logged in to manage products.",
            variant: "destructive"
        });
        return;
    }

    setIsSubmitting(true);
    
    const productData = {
      ...data,
      seller: user.name,
      image: data.image || `https://placehold.co/600x400.png`,
    };

    if (product) {
      updateProduct(product.id, productData);
    } else {
      addProduct(productData);
    }

    toast({
        title: product ? "Product Updated" : "Product Added",
        description: `"${data.name}" has been successfully ${product ? 'updated' : 'added'}.`,
    })

    router.push('/dashboard');
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 mt-6">
       <Card>
        <CardHeader>
            <CardTitle className="font-headline">Product Image</CardTitle>
            <CardDescription>Upload a high-quality image for your product.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid gap-4">
                <div className="w-full aspect-video rounded-md border-2 border-dashed border-muted-foreground/30 flex items-center justify-center relative overflow-hidden">
                    {imagePreview ? (
                        <Image src={imagePreview} alt="Product preview" layout="fill" className="object-cover" />
                    ) : (
                        <div className="text-center text-muted-foreground">
                            <UploadCloud className="mx-auto h-12 w-12" />
                            <p>Image Preview</p>
                        </div>
                    )}
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="image-upload">Upload Image</Label>
                    <Input id="image-upload" type="file" accept="image/*" onChange={handleImageChange} />
                </div>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Product Details</CardTitle>
          <CardDescription>
            Provide the basic information for your product.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Product Name</Label>
            <Input id="name" {...register('name', { required: 'Product name is required' })} />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" {...register('category', { required: 'Category is required' })} />
              {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
               <Controller
                name="price"
                control={control}
                rules={{ required: 'Price is required', min: { value: 0.01, message: 'Price must be positive' } }}
                render={({ field }) => (
                    <Input id="price" type="number" step="0.01" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} />
                )}
                />
              {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Features & Description</CardTitle>
          <CardDescription>
            Highlight what makes your product special.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="keyFeatures">Key Features</Label>
            <Input
              id="keyFeatures"
              placeholder="e.g., Feature 1, Feature 2, Feature 3"
              {...register('keyFeatures', { required: 'Please list at least one key feature' })}
            />
             {errors.keyFeatures && <p className="text-sm text-destructive">{errors.keyFeatures.message}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label htmlFor="description">Product Description</Label>
            </div>
            <Textarea
              id="description"
              rows={6}
              {...register('description', { required: 'Description is required' })}
            />
            {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : (product ? 'Save Changes' : 'Add Product')}
        </Button>
      </div>
    </form>
  );
}
