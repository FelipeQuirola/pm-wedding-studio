import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';
import logo from '@/assets/logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border/30">
      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <Link to="/">
            <img 
              src={logo} 
              alt="Pat Martin Wedding Photography" 
              className="h-14 w-auto mb-8"
            />
          </Link>

          {/* Tagline */}
          <p className="section-subtitle mb-8">
            Based in Connecticut · Serving New England
          </p>

          {/* Navigation */}
          <div className="flex flex-wrap justify-center gap-8 mb-10">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/portfolio" className="nav-link">Portfolio</Link>
            <Link to="/investment" className="nav-link">Investment</Link>
            <Link to="/about-contact" className="nav-link">About & Contact</Link>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 mb-10">
            <a 
              href="https://www.instagram.com/pmweddingct?igsh=MW1mb2xkMnVkYjk0OQ%3D%3D&utm_source=qr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-foreground/60 hover:text-accent transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="mailto:pmweddingct@gmail.com"
              className="text-foreground/60 hover:text-accent transition-colors duration-300"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Divider */}
          <div className="gold-divider mb-8" />

          {/* Copyright */}
          <p className="font-body text-sm text-muted-foreground">
            © {currentYear} PM Wedding Studio™. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
