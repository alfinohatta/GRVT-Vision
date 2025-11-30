
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, BotMessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface HeaderProps {
  sections: { id: string; title: string }[];
}

export default function Header({ sections }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <BotMessageSquare className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">GRVT Vision</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              className="transition-colors hover:text-primary"
            >
              {section.title}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <Link href="/" className="flex items-center mb-6" onClick={() => setIsOpen(false)}>
                <BotMessageSquare className="h-6 w-6 text-primary" />
                <span className="ml-2 font-bold font-headline">GRVT Vision</span>
              </Link>
              <nav className="flex flex-col space-y-4">
                {sections.map((section) => (
                  <Link
                    key={section.id}
                    href={`#${section.id}`}
                    className="transition-colors hover:text-primary"
                    onClick={() => setIsOpen(false)}
                  >
                    {section.title}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
