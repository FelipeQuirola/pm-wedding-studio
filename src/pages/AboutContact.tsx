import { useEffect, useMemo, useRef, useState } from 'react';
import Layout from '@/components/Layout';
import photographerPortrait from '@/assets/photographer-portrait.jpeg';
import firma from '@/assets/patmartin.png';
import { toast } from 'sonner';

import emailjs from '@emailjs/browser';
import ReCAPTCHA from 'react-google-recaptcha';
import { useLocation } from 'react-router-dom';


const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '';
const ENABLE_RECAPTCHA = Boolean(RECAPTCHA_SITE_KEY);

const AboutContact = () => {
  const location = useLocation();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    eventDate: '',
    eventTime: '',
    location: '',
    message: '',
    referral: '',
    additionalInfo: '',
  });

  const [isSending, setIsSending] = useState(false);

  // --- Anti-spam (no visual) ---
  // Honeypot: bots lo llenan; humanos no lo ven.
  const [hp, setHp] = useState('');
  // Timing check: si envían demasiado rápido, probable bot.
  const pageLoadedAtRef = useRef<number>(Date.now());
  // Rate limit local (además EmailJS ya tiene rate limits). :contentReference[oaicite:4]{index=4}
  const lastSubmitAtRef = useRef<number>(0);

  // reCAPTCHA ref (invisible, no altera diseño)
  const recaptchaRef = useRef<ReCAPTCHA | null>(null);

  useEffect(() => {
    pageLoadedAtRef.current = Date.now();
  }, []);

  // ✅ Scroll a la sección cuando llega con hash (/about-contact#inquire)
  useEffect(() => {
    if (!location.hash) return;

    // Espera 1 tick para asegurar que el DOM esté montado
    const t = window.setTimeout(() => {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 0);

    return () => window.clearTimeout(t);
  }, [location.hash]);

  const fullName = useMemo(() => {
    const fn = formData.firstName.trim();
    const ln = formData.lastName.trim();
    return `${fn}${ln ? ' ' + ln : ''}`.trim();
  }, [formData.firstName, formData.lastName]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    // ✅ Anti-spam: honeypot
    if (hp.trim() !== '') {
      // Silencioso para bots
      return;
    }

    // ✅ Anti-spam: timing check (por ejemplo 2.5s mínimo)
    const elapsedMs = Date.now() - pageLoadedAtRef.current;
    if (elapsedMs < 2500) {
      toast.error('Please wait a moment and try again.');
      return;
    }

    // ✅ Anti-spam: rate limit local (10s)
    const now = Date.now();
    if (now - lastSubmitAtRef.current < 10_000) {
      toast.error('Please wait a few seconds and try again.');
      return;
    }
    lastSubmitAtRef.current = now;

    setIsSending(true);

    try {
      // ✅ reCAPTCHA (invisible)
      let captchaToken = '';
      if (ENABLE_RECAPTCHA && recaptchaRef.current) {
        captchaToken = (await recaptchaRef.current.executeAsync()) || '';
        recaptchaRef.current.reset();
        if (!captchaToken) {
          toast.error('Please verify you are human and try again.');
          setIsSending(false);
          return;
        }
      }

      // ✅ Template params (no cambies visual; solo datos)
      const templateParams: Record<string, any> = {
        // Si tu template usa estos nombres, se llenan:
        name: fullName || formData.firstName || 'Website Visitor',
        email: formData.email,
        phone: formData.phone,
        event_date: formData.eventDate,
        event_time: formData.eventTime,
        location: formData.location,
        subject: formData.subject,
        message: formData.message,
        referral: formData.referral,
        additional_info: formData.additionalInfo,

        // ✅ Copia al cliente:
        // En tu template pon en Bcc: {{carbon_copy}} :contentReference[oaicite:5]{index=5}
        carbon_copy: formData.email,

        // ✅ EmailJS reCAPTCHA v2 token (si lo activas en EmailJS + reCAPTCHA)
        'g-recaptcha-response': captchaToken,
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      toast.success('Thank you for your inquiry! We will be in touch within 24–48 hours.');

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        eventDate: '',
        eventTime: '',
        location: '',
        message: '',
        referral: '',
        additionalInfo: '',
      });
      setHp('');
      pageLoadedAtRef.current = Date.now();
    } catch (error) {
      console.error(error);
      toast.error('Could not send your inquiry. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Layout>
      {/* About Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            {/* Portrait */}
            <div className="animate-fade-in">
              <div className="relative">
                <img
                  src={photographerPortrait}
                  alt="Pat Martin - Wedding Photographer"
                  className="w-full aspect-[3/4] object-cover"
                />
                <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent -z-10" />
              </div>
            </div>

            {/* Text */}
            <div className="animate-fade-in-delay">
              <p className="section-subtitle mb-6 font-bold">About</p>
              <img
                src={firma}
                alt="Pat Martin"
                className="mb-8 w-48 md:w-64"
              />
              <div className="gold-divider mb-8 mx-0" />

              <div className="space-y-6 body-text">
                <p>
                  I'm Pat Martin, a wedding photographer and filmmaker based in Connecticut,
                  serving New England.
                </p>
                <p>
                  With a background in journalism and writing, my approach is rooted in
                  observation, storytelling, and emotional awareness.
                </p>
                <p>
                  Every wedding is different — some couples prefer an editorial aesthetic,
                  others a modern, social-ready approach.
                </p>
                <p>
                  My role is to understand your vision and translate it into imagery that
                  feels true to you.
                </p>
                <p>
                  The result is a wedding collection that feels intentional, personal,
                  and meaningful years from now.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="inquire" className="py-24 md:py-32 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16">
              <p className="section-subtitle mb-6">Get in Touch</p>
              <h2 className="section-title mb-4">I'd love to hear from you!</h2>
              <p className="font-sans text-sm uppercase tracking-[0.2em] text-muted-foreground">
                We will be in touch within 24–48 hours.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* ✅ Honeypot (no visual) */}
              <input
                type="text"
                name="website"
                value={hp}
                onChange={(e) => setHp(e.target.value)}
                autoComplete="off"
                tabIndex={-1}
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px' }}
              />

              {/* ✅ reCAPTCHA invisible (no cambia el diseño). Requiere VITE_RECAPTCHA_SITE_KEY */}
              {ENABLE_RECAPTCHA ? (
                <ReCAPTCHA ref={recaptchaRef} sitekey={RECAPTCHA_SITE_KEY} size="invisible" />
              ) : null}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Event Date</label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label">Event Time</label>
                  <input
                    type="time"
                    name="eventTime"
                    value={formData.eventTime}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input resize-none"
                />
              </div>

              <div>
                <label className="form-label">How did you hear about us?</label>
                <select
                  name="referral"
                  value={formData.referral}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">Please select…</option>
                  <option value="instagram">Instagram</option>
                  <option value="google">Google</option>
                  <option value="referral">Referral</option>
                  <option value="vendor">Vendor</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="form-label">Additional Info</label>
                <textarea
                  name="additionalInfo"
                  rows={3}
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  className="form-input resize-none"
                />
              </div>

              <div className="text-center pt-4">
                <button type="submit" className="cta-button" disabled={isSending}>
                  {isSending ? 'Sending…' : 'Send Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutContact;
