
"use client";

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VIDEOS = [
  { id: '1', title: 'Wireless Pro Headphones - Unboxing & Review', thumbnail: 'https://picsum.photos/seed/v1/600/340' },
  { id: '2', title: 'Top 5 Smart Home Gadgets 2026', thumbnail: 'https://picsum.photos/seed/v2/600/340' },
  { id: '3', title: 'Elite Smartwatch Series X Hands-on', thumbnail: 'https://picsum.photos/seed/v3/600/340' },
];

export function VideoSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Expert Reviews & Tests</h2>
          <p className="text-muted-foreground">See our curated picks in action.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VIDEOS.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-4"
            >
              <div className="relative aspect-video rounded-xl overflow-hidden border group cursor-pointer bg-muted">
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-14 w-14 rounded-full bg-white/90 flex items-center justify-center shadow-xl transition-transform group-hover:scale-110">
                    <Play className="h-6 w-6 text-primary fill-primary ml-1" />
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-lg line-clamp-2 leading-snug group-hover:text-primary">
                {video.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
