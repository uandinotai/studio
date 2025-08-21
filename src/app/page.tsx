import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import { MoveRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 md:p-6">
        <Logo />
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0.5 bg-gradient-to-r from-primary to-accent rounded-full blur-xl opacity-50 -z-10"></div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-headline tracking-tighter bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent pb-4">
              Real Connections,
              <br />
              Not Algorithms.
            </h1>
          </div>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            Welcome to UandiNotAi.com, the dating app where genuine
            personalities shine. We believe in connections made by you, not by
            code.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/browse">
                Find Your Match <MoveRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href="/browse">Log In</Link>
            </Button>
          </div>
        </div>
      </main>
      <footer className="p-4 md:p-6 text-center text-muted-foreground text-sm">
        &copy; {new Date().getFullYear()} UandiNotAi.com. All Rights Reserved.
      </footer>
    </div>
  );
}
