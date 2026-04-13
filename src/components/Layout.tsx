import { ReactNode } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-24 md:pt-28">
        {children}
      </main>

      <Footer />

      <WhatsAppFloat
        phone="19592508120"
        message="Hello! I'm interested in your wedding photography and videography services."
      />
    </div>
  );
};

export default Layout;
