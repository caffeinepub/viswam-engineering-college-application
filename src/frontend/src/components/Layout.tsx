import { Outlet, Link, useLocation } from '@tanstack/react-router';
import { GraduationCap, Heart } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'viswam-college'
  );

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-primary to-accent border-b border-border/40 shadow-lg sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="bg-background/90 p-2 rounded-lg shadow-md group-hover:scale-110 transition-transform">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground tracking-tight">
                  Viswam Engineering College
                </h1>
                <p className="text-sm text-primary-foreground/80 hidden md:block">
                  Excellence in Engineering Education
                </p>
              </div>
            </Link>
            <nav className="hidden md:flex gap-6">
              <Link
                to="/"
                className={`text-primary-foreground hover:text-primary-foreground/80 transition-colors font-medium ${
                  location.pathname === '/' ? 'underline underline-offset-4' : ''
                }`}
              >
                Home
              </Link>
              <Link
                to="/about"
                className={`text-primary-foreground hover:text-primary-foreground/80 transition-colors font-medium ${
                  location.pathname === '/about' ? 'underline underline-offset-4' : ''
                }`}
              >
                About
              </Link>
              <Link
                to="/courses"
                className={`text-primary-foreground hover:text-primary-foreground/80 transition-colors font-medium ${
                  location.pathname === '/courses' ? 'underline underline-offset-4' : ''
                }`}
              >
                Courses
              </Link>
              <Link
                to="/fee-structure"
                className={`text-primary-foreground hover:text-primary-foreground/80 transition-colors font-medium ${
                  location.pathname === '/fee-structure' ? 'underline underline-offset-4' : ''
                }`}
              >
                Fee Structure
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gradient-to-r from-primary to-accent border-t border-border/40 mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-primary-foreground mb-3">
                Viswam Engineering College
              </h3>
              <p className="text-primary-foreground/80 text-sm">
                Empowering future engineers with world-class education and cutting-edge facilities.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary-foreground mb-3">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/about" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/courses" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    Our Courses
                  </Link>
                </li>
                <li>
                  <Link to="/fee-structure" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    Fee Structure
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary-foreground mb-3">Contact</h3>
              <p className="text-primary-foreground/80 text-sm">
                Email: info@viswam.edu
                <br />
                Phone: +91 123 456 7890
                <br />
                Address: Viswam Campus, India
              </p>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-6 text-center">
            <p className="text-primary-foreground/80 text-sm flex items-center justify-center gap-2 flex-wrap">
              <span>© {currentYear} Viswam Engineering College. All rights reserved.</span>
              <span className="hidden md:inline">•</span>
              <span className="flex items-center gap-1">
                Built with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground hover:underline font-medium"
                >
                  caffeine.ai
                </a>
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
