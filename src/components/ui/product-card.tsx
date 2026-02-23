
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Star, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { useGeolocation } from '@/hooks/use-geolocation';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { getAffiliateLink } = useGeolocation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group bg-card rounded-xl border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >
      <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          data-ai-hint="product image"
        />
        {product.originalPrice > product.price && (
          <div className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
          </div>
        )}
      </Link>
      
      <div className="p-5 flex flex-col h-full">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-muted'}`}
            />
          ))}
          <span className="text-[10px] font-medium text-muted-foreground ml-1">{product.rating}</span>
        </div>
        
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg line-clamp-1 mb-2 hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>
        
        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">${product.price.toFixed(2)}</span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          
          <Button 
            asChild
            variant="default" 
            size="sm"
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-full group/btn px-6"
          >
            <a href={getAffiliateLink(product.affiliateUrl)} target="_blank" rel="noopener noreferrer">
              View Deal
              <ArrowUpRight className="ml-1 h-3 w-3 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
