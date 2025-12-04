'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ModeToggle } from '@/components/ui/theme-toggle';
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
} from './ui/resizable-navbar';

export default function ResizablePortfolioNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleItemClick = () => {
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { name: 'home', link: '/' },
    { name: 'projects', link: '/projects' },
    { name: 'blog', link: '/blog' },
  ];

  const mobileNavItems = [
    { name: 'Home', link: '/' },
    { name: 'projects', link: '/projects' },
    { name: 'blog', link: '/blog' },
  ];

  return (
    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <div className="flex items-center gap-3">
          <NavItems items={navItems} onItemClick={handleItemClick} />
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />
        </MobileNavHeader>
        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        >
          <div className="flex flex-col gap-5 w-full">
            {mobileNavItems.map((item, idx) => (
              <div
                key={`mobile-nav-${idx}`}
                className="transform transition-transform duration-400"
              >
                <Link 
                  href={item.link}
                  onClick={handleItemClick}
                  className="text-lg font-(family-name:--font-instrument-serif) hover:opacity-80 hover:cursor-progress transition-opacity duration-200 py-1"
                >
                  {item.name}
                </Link>
              </div>
            ))}
            <div className="pt-4 mt-2 border-t border-neutral-200 dark:border-neutral-700 flex items-center justify-between">
              <ModeToggle />
            </div>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
