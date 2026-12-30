import React from 'react';
import { companyDetails } from '../../data/harvidData';
import EnquiryForm from '../common/EnquiryForm';

export default function Contact({ onShowToast }) {
  const { email, phone, displayPhone } = companyDetails.contact;

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="wrap grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <h2 className="display display-2">What should your first agent do?</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Tell us about the work. We will tell you honestly whether it needs an agent, a website
            or something simpler.
          </p>
          <div className="mt-8 flex flex-col items-start gap-2 text-lg font-semibold">
            <a href={`tel:${phone}`} className="py-1.5 hover:text-accent">{displayPhone}</a>
            <a href={`mailto:${email}`} className="py-1.5 hover:text-accent">{email}</a>
          </div>
        </div>
        <div className="lg:col-span-7 cut bg-surface p-6 sm:p-9">
          <EnquiryForm onSent={onShowToast} />
        </div>
      </div>
    </section>
  );
}
