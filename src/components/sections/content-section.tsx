import Interactive3D from '../interactive-3d';

interface ContentSectionProps {
  id: string;
  title: string;
  content: string;
  reverseLayout?: boolean;
  shape?: 'icosahedron' | 'torus' | 'dodecahedron' | 'octahedron' | 'torusKnot' | 'cone' | 'sphere' | 'tetrahedron';
}

export const ContentSection = ({ id, title, content, reverseLayout = false, shape = 'dodecahedron' }: ContentSectionProps) => {

  return (
    <section id={id} className="py-16 sm:py-24 bg-secondary/50 first:bg-background">
      <div className="container mx-auto px-4">
        <div className={`grid md:grid-cols-2 gap-12 items-center`}>
          <div className={reverseLayout ? 'md:order-last' : ''}>
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-6">{title}</h2>
            <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{content}</p>
          </div>
          <div className={`h-80 md:h-96 w-full ${reverseLayout ? 'md:order-first' : ''}`}>
             <Interactive3D shape={shape} />
          </div>
        </div>
      </div>
    </section>
  );
};
