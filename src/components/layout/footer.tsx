import Link from 'next/link';
import { BotMessageSquare, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  sections: { id: string; title: string }[];
}

export default function Footer({ sections }: FooterProps) {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <BotMessageSquare className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">GRVT Vision</span>
            </Link>
            <p className="text-sm text-muted-foreground">A hybrid exchange platform for institutional investors.</p>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-headline text-lg font-semibold mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {sections.map((section) => (
                <Link
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm transition-colors hover:text-primary"
                >
                  {section.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-headline text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                123 Gravity Lane, Crypto Valley, 45678
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                contact@grvt.vision
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                +1 (555) 123-4567
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} GRVT Vision. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
