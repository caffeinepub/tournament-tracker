import { Link, useRouterState } from '@tanstack/react-router';
import { Trophy, Users, Calendar, ClipboardList, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/students', label: 'Students', icon: Users },
  { to: '/tournaments', label: 'Tournaments', icon: Trophy },
  { to: '/participations', label: 'Records', icon: ClipboardList },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const isActive = (to: string) => {
    if (to === '/') return currentPath === '/';
    return currentPath.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-50 bg-navy-dark border-b border-border shadow-lg">
      {/* Banner */}
      <div className="relative w-full h-16 overflow-hidden">
        <img
          src="/assets/generated/tournament-banner.dim_1200x300.png"
          alt="TournaTrak Banner"
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/70 to-transparent" />
        <div className="absolute inset-0 flex items-center px-4 md:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/assets/generated/app-logo.dim_128x128.png"
              alt="TournaTrak Logo"
              className="w-10 h-10 rounded-full object-cover border-2 border-gold"
            />
            <span className="font-display text-3xl text-gold tracking-widest">TournaTrak</span>
          </div>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="bg-navy-dark/95 backdrop-blur-sm px-4 md:px-8">
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1 h-12">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-150 ${
                isActive(to)
                  ? 'bg-gold/20 text-gold border border-gold/40'
                  : 'text-foreground/70 hover:text-foreground hover:bg-secondary'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile nav toggle */}
        <div className="flex md:hidden items-center justify-end h-12">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-foreground"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-navy-dark border-t border-border px-4 pb-4">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-semibold transition-all ${
                isActive(to)
                  ? 'bg-gold/20 text-gold'
                  : 'text-foreground/70 hover:text-foreground hover:bg-secondary'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
