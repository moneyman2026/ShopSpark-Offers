
"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-banner')?.imageUrl || '';

  return (
    <section className="relative w-full overflow-hidden bg-background pt-10 pb-16 md:pt-20 md:pb-32">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase rounded-full bg-primary/10 text-primary">
              Daily Updated Deals
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Elevate Your Lifestyle <br />
              <span className="text-primary italic">Without the Premium Price.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl text-muted-foreground leading-relaxed max-w-2xl"
          >
            ShopSpark curates the world's finest electronics, gadgets, and smart home solutions. We monitor thousands of prices daily to bring you verified, hand-picked deals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="h-14 px-10 text-lg font-bold rounded-full bg-accent hover:bg-accent/90 text-accent-foreground">
              Ver Deals Agora
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-10 text-lg font-bold rounded-full">
              Explore Categories
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-0 right-0 w-full h-full md:w-3/4 pointer-events-none"
      >
        <Image
          src={heroImg}
          alt="Hero background"
          fill
          className="object-cover object-center"
          priority
          data-ai-hint="lifestyle tech gadgets banner"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </motion.div>
    </section>
  );
}
