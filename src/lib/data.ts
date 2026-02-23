
import { PlaceHolderImages } from './placeholder-images';

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  imageUrl: string;
  category: string;
  affiliateUrl: string;
  specs: { [key: string]: string };
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  imageUrl: string;
};

export const CATEGORIES: Category[] = [
  { 
    id: '1', 
    slug: 'tech', 
    name: 'Tech & Gadgets', 
    imageUrl: PlaceHolderImages.find(img => img.id === 'cat-tech')?.imageUrl || '' 
  },
  { 
    id: '2', 
    slug: 'home', 
    name: 'Smart Home', 
    imageUrl: PlaceHolderImages.find(img => img.id === 'cat-home')?.imageUrl || '' 
  },
  { 
    id: '3', 
    slug: 'health', 
    name: 'Health & Fitness', 
    imageUrl: PlaceHolderImages.find(img => img.id === 'cat-health')?.imageUrl || '' 
  },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'SoundMaster Wireless Pro Headphones',
    description: 'Experience studio-quality sound with adaptive noise cancellation and 40-hour battery life.',
    price: 299.99,
    originalPrice: 349.99,
    rating: 4.8,
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-1')?.imageUrl || '',
    category: 'tech',
    affiliateUrl: 'https://amazon.com/dp/example1',
    specs: {
      'Driver Size': '40mm',
      'Battery Life': '40 Hours',
      'Charging': 'USB-C Fast Charge',
      'Connectivity': 'Bluetooth 5.2'
    }
  },
  {
    id: '2',
    title: 'Chronos Elite Smartwatch Series X',
    description: 'Your ultimate health companion with ECG, blood oxygen tracking, and always-on display.',
    price: 199.00,
    originalPrice: 249.00,
    rating: 4.5,
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-2')?.imageUrl || '',
    category: 'tech',
    affiliateUrl: 'https://amazon.com/dp/example2',
    specs: {
      'Display': '1.9" OLED',
      'Sensors': 'ECG, Heart Rate, SpO2',
      'Waterproof': '50m',
      'Compatibility': 'iOS, Android'
    }
  },
  {
    id: '3',
    title: 'Precision Mechanical Keyboard K1',
    description: 'Hot-swappable tactile switches with low-profile design and durable aluminum frame.',
    price: 129.50,
    originalPrice: 159.99,
    rating: 4.9,
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-3')?.imageUrl || '',
    category: 'tech',
    affiliateUrl: 'https://amazon.com/dp/example3',
    specs: {
      'Switches': 'Gateron Brown Tactile',
      'Layout': '75% Compact',
      'Backlight': 'RGB',
      'Wireless': '2.4GHz + Bluetooth'
    }
  },
  {
    id: '4',
    title: 'UltraView 4K Professional Monitor',
    description: 'Perfect for creators with 100% sRGB coverage and 400 nits of brightness.',
    price: 449.00,
    originalPrice: 529.00,
    rating: 4.7,
    imageUrl: PlaceHolderImages.find(img => img.id === 'product-4')?.imageUrl || '',
    category: 'tech',
    affiliateUrl: 'https://amazon.com/dp/example4',
    specs: {
      'Resolution': '3840 x 2160',
      'Panel Type': 'IPS',
      'Refresh Rate': '60Hz',
      'Ports': 'HDMI, DP, USB-C'
    }
  }
];
