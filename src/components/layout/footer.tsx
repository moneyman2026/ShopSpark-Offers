
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-card mt-20">
      <div className="container mx-auto px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold tracking-tight">ShopSpark</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium curated shopping experience. We find the best deals across the web so you don't have to.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/category/tech" className="hover:text-primary transition-colors">Tech & Gadgets</Link></li>
              <li><Link href="/category/home" className="hover:text-primary transition-colors">Smart Home</Link></li>
              <li><Link href="/category/health" className="hover:text-primary transition-colors">Health & Wellness</Link></li>
              <li><Link href="/category/accessories" className="hover:text-primary transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookies" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Business inquiries only:<br />
              contact@shopspark.offers
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t space-y-4">
          <p className="text-[10px] sm:text-xs text-muted-foreground text-center uppercase tracking-widest leading-loose">
            Disclaimer: As an Amazon Associate, ShopSpark earns from qualifying purchases. This site contains affiliate links. When you click on links to various merchants on this site and make a purchase, this can result in this site earning a commission. Affiliate programs and affiliations include, but are not limited to, the Amazon Associates Program.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© {currentYear} ShopSpark Offers. All rights reserved.</p>
            <p>Built with ❤️ for smart shoppers.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
