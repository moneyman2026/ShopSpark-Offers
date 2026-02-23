
import { ShieldCheck, Zap, RefreshCcw, SearchCheck } from 'lucide-react';

const BENEFITS = [
  {
    icon: <SearchCheck className="h-8 w-8 text-primary" />,
    title: 'Verified Curations',
    description: 'Every product is hand-picked by experts to ensure top quality and value.'
  },
  {
    icon: <Zap className="h-8 w-8 text-primary" />,
    title: 'Real-Time Updates',
    description: 'Our deals are updated hourly to ensure you never miss a lightning discount.'
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Secure Shopping',
    description: 'We only link to trusted, official retailers with proven buyer protection.'
  },
  {
    icon: <RefreshCcw className="h-8 w-8 text-primary" />,
    title: 'Always Fresh',
    description: 'Old, expired deals are automatically removed to save your precious time.'
  }
];

export function BenefitsSection() {
  return (
    <section className="py-20 bg-card border-t border-b">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {BENEFITS.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4">
              <div className="h-16 w-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-2">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold tracking-tight">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
