import Layout from '@/components/Layout';
import { Link } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';

// ===== EVENT 01 =====
import portfolio1 from '@/assets/portfolio-1.jpg';
import portfolio2 from '@/assets/portfolio-2.jpg';
import portfolio3 from '@/assets/portfolio-3.jpg';
import portfolio4 from '@/assets/portfolio-4.jpg';
import portfolio5 from '@/assets/portfolio-5.jpg';
import portfolio6 from '@/assets/portfolio-6.jpg';
import portfolio7 from '@/assets/portfolio-7.jpg';
import portfolio8 from '@/assets/portfolio-8.jpg';
import portfolio9 from '@/assets/portfolio-9.jpg';
import portfolio10 from '@/assets/portfolio-10.jpg';
import portfolio11 from '@/assets/portfolio-11.jpg';
import portfolio12 from '@/assets/portfolio-12.jpg';
import portfolio13 from '@/assets/portfolio-13.jpg';

// ✅ FALTANTES HASTA portfolio-29
import portfolio14 from '@/assets/portfolio-14.png';
import portfolio15 from '@/assets/portfolio-15.png';
import portfolio16 from '@/assets/portfolio-16.png';
import portfolio17 from '@/assets/portfolio-17.png';
import portfolio18 from '@/assets/portfolio-18.png';
import portfolio19 from '@/assets/portfolio-19.png';
import portfolio20 from '@/assets/portfolio-20.png';
import portfolio21 from '@/assets/portfolio-21.png';
import portfolio22 from '@/assets/portfolio-22.png';
import portfolio23 from '@/assets/portfolio-23.png';
import portfolio24 from '@/assets/portfolio-24.png';
import portfolio25 from '@/assets/portfolio-25.png';
import portfolio26 from '@/assets/portfolio-26.png';
import portfolio27 from '@/assets/portfolio-27.png';
import portfolio28 from '@/assets/portfolio-28.png';
import portfolio29 from '@/assets/portfolio-29.png';

// ===== EVENT 02 =====
import e2a from '@/assets/1a.png'; // details
import e2b from '@/assets/1b.png'; // bride
import e2c from '@/assets/1c.png'; // bride
import e2d from '@/assets/1e.png'; // ceremony
import e2e from '@/assets/1f.png'; // bride
import e2f from '@/assets/1h.png'; // catering
import e2g from '@/assets/1i.png'; // venue
import e2h from '@/assets/1j.png'; // groom
import e2i from '@/assets/1k.png'; // bride
import e2j from '@/assets/1l.png'; // couple
import e2k from '@/assets/1m.png'; // groom
import e2l from '@/assets/1n.png'; // reception
import e2m from '@/assets/1o.png'; // hands
import e2n from '@/assets/1p.png'; // couple
import e2o from '@/assets/1q.png'; // cake
import e2p from '@/assets/1r.png'; // cake cut

// ===== EVENT 03 (NEW) =====
// Fotos: 1.png ... 7.png
import e3_1 from '@/assets/1.png';
import e3_2 from '@/assets/2.png';
import e3_3 from '@/assets/3.png';
import e3_4 from '@/assets/4.png';
import e3_5 from '@/assets/5.png';
import e3_6 from '@/assets/6.png';
import e3_7 from '@/assets/7.png';

// ===== EVENT 04 =====
// Fotos: a.png ... l.png
import e4a from '@/assets/a.png';
import e4b from '@/assets/b.png';
import e4c from '@/assets/c.png';
import e4d from '@/assets/d.png';
import e4e from '@/assets/e.png';
import e4f from '@/assets/f.png';
import e4g from '@/assets/g.png';
import e4h from '@/assets/h.png';
import e4i from '@/assets/i.png';
import e4j from '@/assets/j.png';
import e4k from '@/assets/k.png';
import e4l from '@/assets/l.png';

const Portfolio = () => {
  const [meta, setMeta] = useState<Record<string, { type: string }>>({});
  const [activeSet, setActiveSet] = useState<{ id: string; src: string; alt: string }[] | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 40);
    return () => clearTimeout(t);
  }, []);

  const classify = (w: number, h: number) => {
    const r = w / h;
    if (r > 1.25) return 'landscape';
    if (r < 0.85) return 'portrait';
    return 'square';
  };

  const aspectClass = (type: string) => {
    if (type === 'portrait') return 'aspect-[4/5] md:aspect-[3/4]';
    if (type === 'landscape') return 'aspect-[16/10] md:aspect-[16/9]';
    return 'aspect-square';
  };

  // ✅ EVENT 01 — ahora completo hasta portfolio-29
  const eventOne = useMemo(
    () =>
      [
        portfolio1, portfolio2, portfolio3, portfolio4, portfolio5, portfolio6,
        portfolio7, portfolio8, portfolio9, portfolio10, portfolio11, portfolio12, portfolio13,
        portfolio14, portfolio15, portfolio16, portfolio17, portfolio18, portfolio19, portfolio20,
        portfolio21, portfolio22, portfolio23, portfolio24, portfolio25, portfolio26, portfolio27,
        portfolio28, portfolio29
      ].map((src, i) => ({
        id: `e1-${i}`,
        src,
        alt: 'Wedding portfolio image',
      })),
    []
  );

  // 🔥 EVENT 02 — EDITORIAL MIX (INTENCIONAL)
  const eventTwo = useMemo(
    () =>
      [
        e2a, e2b, e2g,
        e2c, e2h, e2f,
        e2i, e2d, e2k,
        e2j, e2e, e2l,
        e2m, e2n, e2o, e2p
      ].map((src, i) => ({
        id: `e2-${i}`,
        src,
        alt: 'Documentary wedding story',
      })),
    []
  );

  // ✅ EVENT 03 — 7 fotos (mezcladas) y la 7 al final
  // Horizontales: 1,2,3,4,6
  // Verticales: 5,7  (7 al final sí o sí)
  const eventThree = useMemo(
    () =>
      [
        e3_1, // H
        e3_5, // V
        e3_2, // H
        e3_6, // H
        e3_3, // H
        e3_4, // H
        e3_7, // V (SIEMPRE al final)
      ].map((src, i) => ({
        id: `e3-${i}`,
        src,
        alt: 'New gallery image',
      })),
    []
  );

  // ✨ EVENT 04 — Details & Atmosphere (EDITORIAL SHUFFLE)
const eventFour = useMemo(
  () =>
    [
      e4f,
      e4b,
      e4k,
      e4d,
      e4i,
      e4a,
      e4h,
      e4c,
      e4l,
      e4e,
      e4j,
      e4g,
    ].map((src, i) => ({
      id: `e4-${i}`,
      src,
      alt: 'Wedding details and atmosphere',
    })),
  []
);


  const renderGallery = (images: { id: string; src: string; alt: string }[]) => (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 md:gap-6 [column-fill:_balance]">
      {images.map((img, index) => {
        const type = meta[img.id]?.type || 'square';

        return (
          <button
            key={img.id}
            onClick={() => {
              setActiveSet(images);
              setActiveIndex(index);
            }}
            className={`group mb-4 md:mb-6 w-full break-inside-avoid transition-all duration-700 ${
              mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className={`relative overflow-hidden ${aspectClass(type)} bg-foreground/5`}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                onLoad={(e) => {
                  const w = e.currentTarget.naturalWidth;
                  const h = e.currentTarget.naturalHeight;
                  setMeta((p) => (p[img.id] ? p : { ...p, [img.id]: { type: classify(w, h) } }));
                }}
                className="
                  w-full h-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-[1.05]
                "
              />
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <Layout>
      {/* HEADER */}
      <section className="py-16 md:py-24 bg-background text-center">
        <h1 className="section-title mb-6">Portfolio</h1>
        <div className="gold-divider mb-8" />
        <p className="body-text max-w-3xl mx-auto">
          A curated selection of wedding stories, captured with intention and emotion.
        </p>
      </section>

      {/* EVENT 01 */}
      <section className="pb-24 bg-background">
        <div className="container mx-auto px-6">
          {renderGallery(eventOne)}
        </div>
      </section>

      {/* EVENT 02 */}
      <section className="py-16 bg-background text-center">
        <h2 className="section-title mb-4">Wedding Story — Documentary Series</h2>
        <div className="gold-divider mb-6" />
      </section>

      <section className="pb-32 bg-background">
        <div className="container mx-auto px-6">
          {renderGallery(eventTwo)}
        </div>
      </section>

      {/* EVENT 03 */}
      <section className="py-16 bg-background text-center">
        <h2 className="section-title mb-4">Editorial Collection</h2>
        <div className="gold-divider mb-6" />
      </section>

      <section className="pb-32 bg-background">
        <div className="container mx-auto px-6">
          {renderGallery(eventThree)}
        </div>
      </section>

      {/* EVENT 04 */}
      <section className="py-16 bg-background text-center">
        <h2 className="section-title mb-4">The Beauty in the Details</h2>
        <div className="gold-divider mb-6" />
        <p className="body-text max-w-2xl mx-auto">
          Intimate moments, thoughtful details, and the atmosphere that makes every story unique.
        </p>
      </section>

      <section className="pb-32 bg-background">
        <div className="container mx-auto px-6">
          {renderGallery(eventFour)}
        </div>
      </section>


      {/* LIGHTBOX */}
      {activeIndex !== null && activeSet && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={() => setActiveIndex(null)}
        >
          <img
            src={activeSet[activeIndex].src}
            className="max-h-[85vh] max-w-[90vw] object-contain"
            alt=""
          />
        </div>
      )}

      {/* CTA */}
      <section className="py-24 bg-secondary text-center">
        <h2 className="section-title mb-6">Let’s Tell Your Story</h2>
        <Link to="/about-contact" className="cta-button">
          Inquire Now
        </Link>
      </section>
    </Layout>
  );
};

export default Portfolio;
