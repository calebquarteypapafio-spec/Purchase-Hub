"use client";

import { useState, useMemo } from 'react';
import type { Product } from '@/types';
import { getProducts } from '@/lib/data';
import { ProductCard } from '@/components/products/product-card';
import { ProductFilters } from '@/components/products/product-filters';

export default function Home() {
  const [allProducts] = useState<Product[]>(() => getProducts());
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesCategory =
        categoryFilter === 'all' || product.category === categoryFilter;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allProducts, searchQuery, categoryFilter]);

  const categories = useMemo(() => {
    const allCategories = allProducts.map((p) => p.category);
    return ['all', ...Array.from(new Set(allCategories))];
  }, [allProducts]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Welcome to Purchase Hub
        </h1>
        <p className="text-muted-foreground mt-2">
          Discover a world of products, sold by people like you.
        </p>
      </div>
      <ProductFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        categories={categories}
      />
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted-foreground">
          <h2 className="text-2xl font-semibold">No Products Found</h2>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
