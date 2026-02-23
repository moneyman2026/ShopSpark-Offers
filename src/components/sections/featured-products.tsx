
"use client";

import { motion } from 'framer-motion';
import { PRODUCTS } from '@/lib/data';
import { ProductCard } from '@/components/ui/product-card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function FeaturedProducts() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div className="space-y-4">
            <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Today's Featured Deals</h2>
            <p className="text-muted-foreground max-w-xl">
              Hand-picked selections of our most popular products at their lowest recorded prices.
            </p>
          </div>
          <Link href="/search" className="hidden sm:flex items-center gap-2 font-semibold text-primary hover:underline group">
            View All Deals
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-12 sm:hidden text-center">
           <Link href="/search" className="inline-flex items-center gap-2 font-semibold text-primary">
            View All Deals
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
