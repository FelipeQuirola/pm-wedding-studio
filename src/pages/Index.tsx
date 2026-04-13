import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import heroImage from '@/assets/hero-wedding.jpg';

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-7rem)] flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Elegant wedding couple in New England estate garden"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-foreground/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            {/* Brand Identity */}
            <div className="mb-8 animate-fade-in">
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-normal tracking-tight text-background mb-2">
                PM
              </h1>
              <p className="font-sans text-sm md:text-base uppercase tracking-[0.4em] text-background/90">
                Wedding Studio™
              </p>
            </div>

            {/* Tagline */}
            <p className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] text-background/80 mb-8 animate-fade-in-delay">
              Refined documentary wedding photography & videography
            </p>

            <p className="font-sans text-xs uppercase tracking-[0.25em] text-background/70 mb-12 animate-fade-in-delay">
              Based in Connecticut · Serving New England
            </p>

            {/* Divider */}
            <div className="w-16 h-px bg-accent mx-auto mb-12 animate-fade-in-delay" />

            {/* Hero Text */}
            <p className="font-body text-lg md:text-xl lg:text-2xl text-background/95 leading-relaxed max-w-3xl mx-auto mb-12 animate-fade-in-delay-2 text-balance">
              Timeless wedding photography and videography, capturing authentic moments 
              with refined elegance, thoughtfully created for lasting memories and modern sharing.
            </p>

            {/* CTA Button */}
            <div className="animate-fade-in-delay-3">
              <Link
                to="/about-contact#inquire"
                className="cta-button"
              >
                Inquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in-delay-3">
          <div className="w-px h-16 bg-background/40" />
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-subtitle mb-6">Our Approach</p>
            <h2 className="section-title mb-6">
              Where Documentary Meets Editorial
            </h2>
            
            {/* Elegant Editorial Detail Block */}
            <div className="bg-secondary/40 border border-accent/20 px-8 py-6 mb-10 max-w-2xl mx-auto">
              <div className="gold-divider mb-6" />
              <p className="body-text">
                We believe the most beautiful moments are often the unscripted ones — 
                a stolen glance, a quiet tear, the warmth of genuine laughter. 
                Our approach combines the authenticity of documentary photography 
                with refined editorial sensibility, creating imagery that feels 
                both timeless and effortlessly elegant.
              </p>
              <div className="gold-divider mt-6" />
            </div>
            
            <Link to="/portfolio" className="cta-button-outline">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="section-subtitle mb-6">What We Offer</p>
            <h2 className="section-title">Wedding Collections</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'The Signature Experience', id: 'signature' },
              { name: 'The Storyteller Experience', id: 'storyteller' },
              { name: 'The Shareable Experience', id: 'shareable' },
            ].map((collection, index) => (
              <div
                key={collection.name}
                className="bg-background p-8 text-center border border-border/30 hover:border-accent/50 transition-all duration-500"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <h3 className="font-serif text-xl md:text-2xl mb-4">{collection.name}</h3>
                <div className="gold-divider mb-6" />
                <Link
                to="/investment"
                state={{ scrollToId: collection.id }}
                className="cta-button-outline text-sm px-6 py-3"
              >
                View Details
              </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/investment" className="cta-button-outline">
              Explore All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="section-subtitle mb-6">Begin Your Story</p>
            <h2 className="section-title mb-8">
              Let's Create Something Beautiful
            </h2>
            <div className="gold-divider mb-8" />
            <p className="body-text mb-10">
              Every love story deserves to be told with intention and artistry. 
              We'd love to learn about your wedding and discuss how we can 
              capture your day in a way that feels authentically you.
            </p>
            <Link to="/about-contact" className="cta-button">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
