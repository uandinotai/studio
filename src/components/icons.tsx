import { Gem, Sparkles } from 'lucide-react';

export const Logo = ({ className }: { className?: string }) => (
  <div className={`flex items-center gap-2 text-xl font-bold font-headline text-primary ${className}`}>
    <div className="relative">
      <Gem className="h-7 w-7 text-primary" />
      <Sparkles className="h-3 w-3 absolute -top-1 -right-1 text-accent" />
    </div>
    <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
      UandiNotAi
    </span>
  </div>
);
