
"use client";

import { motion } from 'framer-motion';
import { CATEGORIES } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';

export function CategoriesSection() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Browse by Category</h2>
          <p className="text-muted-foreground">Find specifically what you're looking for.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group h-64 rounded-2xl overflow-hidden border shadow-sm"
            >
              <Link href={`/category/${category.slug}`} className="block h-full w-full">
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint="category background"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
                  <h3 className="text-2xl font-bold text-white tracking-tight drop-shadow-lg">
                    {category.name}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
