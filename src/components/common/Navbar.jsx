import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import Brand from './Brand';

const navLinks = [
  { id: 'services', label: 'Agentic AI' },
  { id: 'mcp', label: 'MCP' },
  { id: 'software', label: 'Websites & software' },
  { id: 'products', label: 'Our work' },
  { id: 'about', label: 'Founders' },
];

export default function Navbar({ onOpenQuoteModal }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const ThemeIcon = theme === 'dark' ? Sun : Moon;
  const MenuIcon = isMenuOpen ? X : Menu;

  return (
    <header className="sticky top-0 z-40 bg-bg border-b border-line">
      <div className="wrap flex items-center justify-between gap-6 h-16 lg:h-[4.5rem]">
        <Brand />

        <nav aria-label="Main" className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="py-2 text-[0.95rem] font-medium whitespace-nowrap text-muted hover:text-ink transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="w-11 h-11 grid place-items-center text-muted hover:text-ink"
          >
            <ThemeIcon className="w-5 h-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={onOpenQuoteModal} className="btn btn-brand max-sm:hidden whitespace-nowrap">
            Start a project
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            className="lg:hidden w-11 h-11 grid place-items-center"
          >
            <MenuIcon className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav aria-label="Mobile" className="lg:hidden absolute inset-x-0 top-full bg-bg border-b border-line">
          <div className="wrap py-4 flex flex-col">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setIsMenuOpen(false)} className="py-3 text-xl font-semibold">
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => { setIsMenuOpen(false); onOpenQuoteModal(); }}
              className="btn btn-brand mt-3 sm:hidden"
            >
              Start a project
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
