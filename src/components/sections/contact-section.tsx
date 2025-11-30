import { ContactForm } from '@/components/contact-form';

interface ContactSectionProps {
  content?: string;
}

export function ContactSection({ content }: ContactSectionProps) {
  return (
    <section id="contact" className="py-16 sm:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6">Get In Touch</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8 whitespace-pre-line">
              {content || 'Have a question or want to partner with us? We’d love to hear from you. Fill out the form, and a member of our team will get back to you shortly.'}
            </p>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
