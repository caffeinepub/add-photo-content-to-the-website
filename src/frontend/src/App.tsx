import { Card, CardContent } from '@/components/ui/card';
import { Camera } from 'lucide-react';
import { SiX, SiInstagram, SiFacebook } from 'react-icons/si';

function App() {
  const currentYear = new Date().getFullYear();

  const galleryImages = [
    {
      src: '/assets/generated/gallery-coffee.dim_1200x800.png',
      alt: 'Coffee cup and notebook on wooden table with soft natural lighting',
      caption: 'Morning Inspiration'
    },
    {
      src: '/assets/generated/gallery-city.dim_1200x800.png',
      alt: 'City street at golden hour with warm sunlight and motion blur',
      caption: 'Urban Golden Hour'
    },
    {
      src: '/assets/generated/gallery-plant.dim_1200x800.png',
      alt: 'Minimal indoor plant corner with neutral tones and natural light',
      caption: 'Peaceful Spaces'
    }
  ];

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
                  PhotoStory
                </h1>
                <p className="text-xs text-muted-foreground">Capturing moments</p>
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
                Visual Stories
              </h2>
              <p className="text-lg md:text-xl text-white/90 drop-shadow-lg max-w-2xl mx-auto font-light">
                Discover the beauty in everyday moments through our lens
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
                Featured Collection
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                A curated selection of moments that tell a story
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {galleryImages.map((image, index) => (
                <Card
                  key={index}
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
                About Our Vision
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                We believe that every moment holds a story worth telling. Through our photography,
                we capture the essence of life's beautiful details—from the quiet morning coffee
                to the vibrant energy of city streets at golden hour.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our mission is to inspire you to see the extraordinary in the ordinary,
                one frame at a time.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 tracking-tight">
                Let's Connect
              </h3>
              <p className="text-muted-foreground text-lg mb-8">
                Follow our journey and stay inspired with our latest captures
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
              <span>© {currentYear} PhotoStory. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with</span>
              <Camera className="h-4 w-4 text-primary" />
              <span>using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'photostory-app'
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
