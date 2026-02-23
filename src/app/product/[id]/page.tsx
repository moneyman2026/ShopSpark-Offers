
"use client";

import { use } from 'react';
import Image from 'next/image';
import { PRODUCTS } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Star, Shield, Truck, Share2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGeolocation } from '@/hooks/use-geolocation';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = PRODUCTS.find((p) => p.id === id);
  const { getAffiliateLink } = useGeolocation();

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 group">
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Back to Deals
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
        {/* Product Images */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="aspect-square relative rounded-3xl overflow-hidden border bg-card shadow-sm">
            <Image
              src={product.imageUrl}
              alt={product.title}
              fill
              className="object-cover"
              priority
              data-ai-hint="product primary image"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className={`aspect-square relative rounded-xl overflow-hidden border cursor-pointer hover:border-primary transition-colors ${i === 0 ? 'border-primary' : ''}`}>
                <Image
                  src={product.imageUrl}
                  alt={`View ${i + 1}`}
                  fill
                  className="object-cover opacity-80"
                  data-ai-hint="product thumbnail"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                {product.category}
              </span>
              <button className="h-10 w-10 flex items-center justify-center rounded-full border hover:bg-muted transition-colors">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
            
            <h1 className="font-headline text-3xl md:text-5xl font-bold tracking-tight">
              {product.title}
            </h1>

            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-muted'}`} />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating} Rating</span>
              <span className="text-muted-foreground px-2 text-xs">•</span>
              <span className="text-sm text-primary font-semibold">Verified Deal</span>
            </div>
          </div>

          <div className="bg-secondary/30 p-6 rounded-3xl space-y-4 mb-8">
            <div className="flex items-end gap-3">
              <span className="text-4xl font-bold tracking-tight">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <span className="text-xl text-muted-foreground line-through pb-1">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded-full mb-1">
                Save ${ (product.originalPrice - product.price).toFixed(2) }
              </span>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <Button 
              asChild
              className="w-full h-16 text-xl font-bold rounded-2xl bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl transition-all"
            >
              <a href={getAffiliateLink(product.affiliateUrl)} target="_blank" rel="noopener noreferrer">
                Comprar Agora
              </a>
            </Button>
            
            <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest pt-2">
              Safe & Secure redirect to Official Retailer
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold border-b pb-4">Specifications</h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-dashed pb-2">
                  <dt className="text-sm text-muted-foreground">{key}</dt>
                  <dd className="text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-12">
            <div className="flex items-start gap-3 p-4 rounded-xl border">
              <Truck className="h-6 w-6 text-primary shrink-0" />
              <div>
                <h4 className="text-sm font-bold">Fast Delivery</h4>
                <p className="text-xs text-muted-foreground">Free shipping on qualifying orders.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl border">
              <Shield className="h-6 w-6 text-primary shrink-0" />
              <div>
                <h4 className="text-sm font-bold">Guaranteed Price</h4>
                <p className="text-xs text-muted-foreground">Best price tracked in last 30 days.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products */}
      <section className="mt-24 space-y-12">
        <h2 className="font-headline text-3xl font-bold text-center">People also viewed</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedProducts.map(p => (
            <div key={p.id} className="bg-card rounded-2xl border p-4 group">
               <Link href={`/product/${p.id}`} className="block relative aspect-video rounded-xl overflow-hidden mb-4">
                  <Image src={p.imageUrl} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform" />
               </Link>
               <h4 className="font-bold mb-2 group-hover:text-primary transition-colors">{p.title}</h4>
               <div className="flex items-center justify-between">
                  <span className="font-bold text-lg">${p.price.toFixed(2)}</span>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/product/${p.id}`}>View Deal</Link>
                  </Button>
               </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
