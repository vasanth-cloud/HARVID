import React from 'react';
import { companyDetails } from '../../data/harvidData';
import Brand from './Brand';

const links = [
  { id: 'services', label: 'Agentic AI' },
  { id: 'mcp', label: 'MCP' },
  { id: 'software', label: 'Websites & software' },
  { id: 'products', label: 'Our work' },
  { id: 'about', label: 'Founders' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const { email, phone, displayPhone, whatsappLink } = companyDetails.contact;

  return (
    <footer className="bg-surface pt-16 pb-10">
      <div className="wrap">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-6">
            <Brand />
            <p className="mt-5 max-w-md leading-relaxed text-muted">{companyDetails.description}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 flex flex-col items-start">
            {links.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="py-1.5 text-muted hover:text-ink">{link.label}</a>
            ))}
          </nav>
          <div className="md:col-span-3 flex flex-col items-start">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="py-1.5 text-muted hover:text-ink">WhatsApp</a>
            <a href={`tel:${phone}`} className="py-1.5 text-muted hover:text-ink">{displayPhone}</a>
            <a href={`mailto:${email}`} className="py-1.5 text-muted hover:text-ink">{email}</a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-line text-sm leading-relaxed text-muted space-y-2">
          <p>
            Registration notice: HARVID is currently in its pre-registration and active software
            development phase. Incorporation is pending.
          </p>
          <p>© {new Date().getFullYear()} HARVID(India). Founded by A. Vasanth & T. S. Padmesh.</p>
        </div>
      </div>
    </footer>
  );
}
