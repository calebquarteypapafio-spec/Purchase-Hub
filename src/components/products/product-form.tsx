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
import { generateDescriptionAction } from '@/lib/actions';
import { Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ProductFormProps {
  product?: Product;
}

type FormData = Omit<Product, 'id' | 'seller' | 'image'>;

export default function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { register, handleSubmit, control, watch, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      name: product?.name || '',
      category: product?.category || '',
      price: product?.price || 0,
      keyFeatures: product?.keyFeatures || '',
      description: product?.description || '',
    },
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = (data: FormData) => {
    setIsSubmitting(true);
    const productData = {
      ...data,
      seller: 'Current User', // Mock seller
      image: product?.image || 'https://placehold.co/600x400.png',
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

  const handleGenerateDescription = async () => {
    setIsGenerating(true);
    const formData = watch();
    try {
      const result = await generateDescriptionAction({
        productName: formData.name,
        category: formData.category,
        keyFeatures: formData.keyFeatures,
        targetAudience: 'General Audience', // This can be a form field
      });

      if (result.description) {
        setValue('description', result.description);
        toast({
            title: "Description Generated!",
            description: "The AI-powered description has been added.",
        })
      } else {
        throw new Error("Failed to get description")
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate a description. Please try again.",
      });
    } finally {
      setIsGenerating(false);
    }
  };


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 mt-6">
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
                <Button type="button" variant="ghost" size="sm" onClick={handleGenerateDescription} disabled={isGenerating}>
                    <Sparkles className={`mr-2 h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                    {isGenerating ? 'Generating...' : 'Generate with AI'}
                </Button>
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
