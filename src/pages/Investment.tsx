import Layout from '@/components/Layout';
import { Link } from 'react-router-dom';
import { Share2 } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Custom icons as SVG components for elegant look
const RingsIcon = () => (
  <svg
    className="w-10 h-10 mx-auto text-accent"
    viewBox="0 0 64 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Left ring */}
    <ellipse cx="26" cy="26" rx="16" ry="10" />
    {/* Right ring (slightly overlapping) */}
    <ellipse cx="38" cy="22" rx="16" ry="10" />
    {/* Diamond */}
    <polygon points="38,6 41,10 38,14 35,10" fill="currentColor" stroke="none" />
  </svg>
);

const CameraIcon = () => (
  <svg className="w-10 h-10 mx-auto text-accent" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="4" y="12" width="40" height="28" rx="4" />
    <circle cx="24" cy="26" r="8" />
    <path d="M14 12V8h20v4" />
    <circle cx="24" cy="26" r="3" />
  </svg>
);

const MobileIcon = () => (
  <svg
    className="w-10 h-10 mx-auto text-accent"
    viewBox="0 0 64 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Phone */}
    <rect x="10" y="4" width="28" height="40" rx="4" />
    <line x1="10" y1="10" x2="38" y2="10" />
    <circle cx="24" cy="38" r="1.5" />

    {/* Location card (moved to the right, slightly lower, with a gap) */}
    <rect x="42" y="22" width="18" height="18" rx="5" />

    {/* Pin */}
    <path d="M51 27.5c-2.2 0-4 1.6-4 3.8 0 2.7 4 5.9 4 5.9s4-3.2 4-5.9c0-2.2-1.8-3.8-4-3.8z" />
    <circle cx="51" cy="31" r="1.2" />
  </svg>
);

const Investment = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  }, [location]);

  const collections = [
    {
      id: 'signature',
      name: 'The Signature Experience',
      price: '$2,800',
      description: 'A fully curated wedding experience where aesthetics, light, and detail are essential.',
      featured: false,
      icon: RingsIcon,
      features: [
        'Engagement or pre-wedding session',
        'Full wedding day coverage (preparations to final dance)',
        'Two photographers + one videographer',
        'Professional lighting (soft, controlled, natural-looking)',
        'Editorial-style photography with refined guidance',
        'Emphasis on details: attire, florals, décor, and architecture',
        'Three short highlight films (15–45 sec): Preparations, Ceremony, Reception',
        'Vertical photography (4:5 & 9:16) optimized for modern sharing',
        'Digital photo frame with your wedding pictures included',
        'Online gallery with fully edited, high-resolution images',
        'Personalized consultation and timeline planning',
      ],
      idealFor:
        'Couples hosting elegant weddings where visual consistency, clean compositions, and a polished editorial look matter.',
      howWeWork:
        'Structured timelines, intentional direction, and close coordination with your planner to ensure every visual element is thoughtfully aligned.',
    },
    {
      id: 'storyteller',
      name: 'The Storyteller Experience',
      price: '$2,400',
      description: 'Authentic, unscripted moments documented naturally and beautifully.',
      featured: true,
      icon: CameraIcon,
      // ✅ PERFECT BALANCE: mismos servicios, micro-explicación corta (sin pasarse)
      features: [
        'Engagement or pre-wedding session (relaxed, natural, no posing)',
        'Full wedding day coverage (from preparations to final moments)',
        'Two photographers + one videographer (complete visual coverage)',
        'Discreet professional lighting (used only when needed)',
        'Emotion-driven documentary approach (real moments, not staged)',
        'Natural interactions and behind-the-scenes moments',
        'Vertical photography for social sharing',
        'Two documentary-style highlight films (30–60 sec)',
        'Digital photo frame with your wedding pictures included',
        'Online gallery with high-resolution edited images',
        'Personalized consultation',
      ],
      idealFor:
        'Couples who value authenticity over perfection — spontaneous emotions, honest narratives, and meaningful details.',
      // ✅ Shorter, cleaner (no bloque gigante)
      howWeWork:
        'Minimal intervention, maximum awareness. We anticipate moments as they unfold and let the story lead.',
    },
    {
      id: 'shareable',
      name: 'The Shareable Experience',
      price: '$2,200',
      description: 'Elevated, tasteful content designed for modern couples who love sharing.',
      featured: false,
      icon: MobileIcon,
      features: [
        'Engagement or pre-wedding session',
        'Full wedding day coverage',
        'Two photographers + dedicated Wedding Content Creator',
        'Professional lighting',
        'Key moments + portraits of couple, family, and guests',
        'Vertical photography (4:5 & 9:16) optimized for platforms',
        'Three short-form films (15–20 sec): Best moments, Reactions & details, Celebration & behind-the-scenes',
        'Online gallery with fully edited images',
        'Digital photo frame with your wedding pictures included',
        'Personalized consultation',
      ],
      idealFor:
        'Social, modern couples who want professional-quality content that feels elevated, tasteful, and effortless — never trendy or overproduced. Designed for those who want beautiful memories and polished content ready to share.',
      howWeWork:
        "We capture moments as they happen, with an eye toward how they’ll be remembered and shared. Fast, intentional, and visually consistent with your full wedding story.",
    },
  ];

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-subtitle mb-6 animate-fade-in">Investment</p>
            <h1 className="section-title mb-8 animate-fade-in">Wedding Collections</h1>
            <div className="gold-divider mb-8 animate-fade-in-delay" />
            <p className="body-text animate-fade-in-delay">
              Each collection is thoughtfully designed to capture your wedding
              with artistry, care, and a deep understanding of what matters most.
            </p>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="pb-24 md:pb-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {collections.map((collection, index) => {
              const IconComponent = collection.icon;
              return (
                <div
                  key={collection.name}
                  id={collection.id}
                  className={`${
                    collection.featured
                      ? 'bg-secondary/30 border-2 border-accent shadow-xl relative'
                      : 'bg-secondary/20 border border-accent/30'
                  } p-8 md:p-10 transition-all duration-500 hover:shadow-xl scroll-mt-32`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {collection.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent text-accent-foreground font-sans text-xs uppercase tracking-widest">
                      Recommended
                    </div>
                  )}

                  {/* Icon */}
                  <div className="mb-6">
                    <IconComponent />
                  </div>

                  {/* Collection Name - Script Font Accent */}
                  <h3 className="font-script text-2xl md:text-3xl text-center mb-4 italic">
                    {collection.name}
                  </h3>

                  {/* Price */}
                  <p className="text-center mb-6">
                    <span className="font-sans text-sm uppercase tracking-widest text-muted-foreground">
                      Starting at{' '}
                    </span>
                    <span className="font-serif text-3xl text-accent">{collection.price}</span>
                  </p>

                  {/* Description */}
                  <p className="font-body text-center text-foreground/70 mb-8 leading-relaxed">
                    {collection.description}
                  </p>

                  {/* Divider */}
                  <div className="gold-divider mb-8" />

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {collection.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span className="font-body text-sm text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Ideal For + How We Work */}
                  {(collection.idealFor || collection.howWeWork) && (
                    <div className="mb-8 space-y-5">
                      {collection.idealFor && (
                        <div className="p-4 bg-background/50 border border-accent/30">
                          <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-2">
                            Ideal for
                          </p>
                          <p className="font-body text-sm text-foreground/80 leading-relaxed">
                            {collection.idealFor}
                          </p>
                        </div>
                      )}

                      {collection.howWeWork && (
                        <div className="p-4 bg-background/50 border border-accent/30">
                          <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground mb-2">
                            How we work
                          </p>
                          <p className="font-body text-sm text-foreground/80 leading-relaxed">
                            {collection.howWeWork}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Social Media Badge */}
                  <div className="flex items-center justify-center gap-2 p-4 bg-background/50 border border-accent/30 mb-8">
                    <Share2 size={16} className="text-accent" />
                    <span className="font-sans text-xs uppercase tracking-widest text-accent">
                      Social Media Ready Content
                    </span>
                  </div>

                  {/* CTA */}
                  <Link
                    to="/about-contact"
                    className={collection.featured ? 'cta-button w-full text-center' : 'cta-button-outline w-full text-center'}
                  >
                    Inquire for Details
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-24 md:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-subtitle mb-6">Tailored For You</p>
            <h2 className="font-script text-4xl md:text-5xl italic mb-8">
              Custom Packages Available
            </h2>
            <div className="gold-divider mb-8" />
            <p className="body-text mb-10">
              Every wedding is unique. If you don't see exactly what you're looking for,
              we're happy to create a custom collection that perfectly suits your day,
              your vision, and your priorities.
            </p>
            <Link to="/about-contact" className="cta-button">
              Let's Talk
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Investment;
