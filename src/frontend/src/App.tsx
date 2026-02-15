import { Card, CardContent } from '@/components/ui/card';
import { Camera } from 'lucide-react';
import { SiX, SiInstagram, SiFacebook } from 'react-icons/si';

function App() {
  const currentYear = new Date().getFullYear();

  const galleryImages = [
    {
      order: 1,
      src: '/assets/IMG-20251231-WA0002 (2).jpg',
      alt: 'Product showcase',
      caption: 'Featured Product'
    },
    {
      order: 2,
      src: '/assets/IMG-20251231-WA0002 (3).jpg',
      alt: 'Product display',
      caption: 'Quality Display'
    },
    {
      order: 3,
      src: '/assets/IMG-20260102-WA0001.jpg',
      alt: 'Enterprise showcase',
      caption: 'Our Collection'
    },
    {
      order: 4,
      src: '/assets/IMG-20260102-WA0002.jpg',
      alt: 'Product range',
      caption: 'Wide Range'
    },
    {
      order: 5,
      src: '/assets/IMG-20260124-WA0011.jpg',
      alt: 'Featured item',
      caption: 'Premium Selection'
    },
    {
      order: 6,
      src: '/assets/IMG-20260202-WA0008.jpg',
      alt: 'Product detail',
      caption: 'Detailed View'
    },
    {
      order: 7,
      src: '/assets/IMG-20260202-WA0009.jpg',
      alt: 'Showcase item',
      caption: 'Quality Products'
    },
    {
      order: 8,
      src: '/assets/IMG-20260202-WA0010.jpg',
      alt: 'Product presentation',
      caption: 'Professional Display'
    },
    {
      order: 9,
      src: '/assets/IMG-20260202-WA0011.jpg',
      alt: 'Enterprise product',
      caption: 'Business Solutions'
    },
    {
      order: 10,
      src: '/assets/IMG-20260202-WA0012.jpg',
      alt: 'Product lineup',
      caption: 'Complete Range'
    },
    {
      order: 11,
      src: '/assets/IMG-20260202-WA0013.jpg',
      alt: 'Featured showcase',
      caption: 'Top Selection'
    },
    {
      order: 12,
      src: '/assets/IMG-20260202-WA0014.jpg',
      alt: 'Product gallery',
      caption: 'Gallery View'
    },
    {
      order: 13,
      src: '/assets/IMG-20260202-WA0015.jpg',
      alt: 'Enterprise display',
      caption: 'Professional Range'
    },
    {
      order: 14,
      src: '/assets/IMG-20260202-WA0016.jpg',
      alt: 'Product collection',
      caption: 'Curated Collection'
    },
    {
      order: 15,
      src: '/assets/IMG-20260202-WA0017.jpg',
      alt: 'Showcase display',
      caption: 'Display Excellence'
    },
    {
      order: 16,
      src: '/assets/IMG-20260202-WA0018.jpg',
      alt: 'Product feature',
      caption: 'Featured Items'
    },
    {
      order: 17,
      src: '/assets/IMG-20260202-WA0019.jpg',
      alt: 'Enterprise showcase',
      caption: 'Business Display'
    },
    {
      order: 18,
      src: '/assets/IMG-20260202-WA0020-1.jpg',
      alt: 'Product highlight',
      caption: 'Highlighted Products'
    },
    {
      order: 19,
      src: '/assets/IMG-20260202-WA0020.jpg',
      alt: 'Final showcase',
      caption: 'Complete Showcase'
    }
  ];

  // Sort gallery images by order field
  const sortedGalleryImages = [...galleryImages].sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Camera className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-foreground">
                  Preet Enterprises
                </h1>
                <p className="text-xs text-muted-foreground">Quality Products</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a
                href="#gallery"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Gallery
              </a>
              <a
                href="#about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-10" />
          <img
            src="/assets/generated/hero-workspace.dim_1600x900.png"
            alt="Modern workspace with warm natural light streaming through windows"
            className="w-full h-[60vh] md:h-[70vh] object-cover"
          />
          <div className="absolute inset-0 z-20 flex items-center justify-center">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white drop-shadow-2xl mb-4 tracking-tight">
                Preet Enterprises
              </h2>
              <p className="text-lg md:text-xl text-white/90 drop-shadow-lg max-w-2xl mx-auto font-light">
                Your trusted partner for quality products and services
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                Our Product Gallery
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore our comprehensive range of quality products
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {sortedGalleryImages.map((image) => (
                <Card
                  key={image.order}
                  className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl"
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden aspect-[3/2]">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-5">
                      <h4 className="text-lg font-semibold text-foreground mb-1">
                        {image.caption}
                      </h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {image.alt}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 tracking-tight">
                About Preet Enterprises
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                At Preet Enterprises, we are committed to delivering excellence through our
                comprehensive range of quality products and services. Our dedication to customer
                satisfaction and product quality sets us apart in the industry.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                With years of experience and a focus on innovation, we continue to serve our
                customers with integrity and professionalism.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 tracking-tight">
                Get In Touch
              </h3>
              <p className="text-muted-foreground text-lg mb-8">
                Connect with us to learn more about our products and services
              </p>
              <div className="flex justify-center gap-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on Instagram"
                >
                  <SiInstagram className="h-5 w-5" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on Facebook"
                >
                  <SiFacebook className="h-5 w-5" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
                  aria-label="Follow us on X"
                >
                  <SiX className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© {currentYear} Preet Enterprises. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with</span>
              <Camera className="h-4 w-4 text-primary" />
              <span>using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'preet-enterprises'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
