import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Interactive3D from '../interactive-3d';

interface HeroSectionProps {
  content?: string;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-background">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center min-h-[90vh] py-20 sm:py-24">
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-foreground">
            The Future of Exchange is Hybrid.
          </h1>
          <p className="max-w-3xl mx-auto lg:mx-0 text-lg md:text-xl mb-8 text-foreground/80">
            {content || 'GRVT is a hybrid crypto derivatives exchange that offers the best of both centralized and decentralized worlds: a centralized user experience with decentralized, self-custodial security.'}
          </p>
          <div className="flex justify-center lg:justify-start gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="#about">
                Learn More <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="#contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
        <div className="relative h-80 md:h-96 w-full max-w-lg mx-auto lg:max-w-none">
          <Interactive3D shape="icosahedron" />
        </div>
      </div>
    </section>
  );
}
