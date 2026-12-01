import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MenuSection from './components/MenuSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <MenuSection />
        <ContactSection />
        <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
          <div className="mx-auto max-w-6xl px-6">
            <p>&copy; {new Date().getFullYear()} Ember Coffee. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
