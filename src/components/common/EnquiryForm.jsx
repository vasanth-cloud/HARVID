import React, { useId } from 'react';
import { companyDetails, enquiryTopics } from '../../data/harvidData';

// The site has no backend, so an enquiry is handed to WhatsApp or the visitor's
// email app. The confirmation must say that they still have to press send.
export default function EnquiryForm({ onSent }) {
  const id = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Hi HARVID, I'm ${data.get('name')}.`,
      `I need: ${data.get('topic')}`,
      '',
      data.get('message')
    ].join('\n');

    if (e.nativeEvent.submitter?.value === 'email') {
      const subject = encodeURIComponent(`Website enquiry from ${data.get('name')}`);
      window.location.href = `mailto:${companyDetails.contact.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
      onSent('Your message is ready in your email app. Press send there to reach us.');
    } else {
      const url = `https://wa.me/${companyDetails.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      onSent('Your message is ready in WhatsApp. Press send there to reach us.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${id}-name`} className="block mb-2 font-semibold">Your name</label>
          <input id={`${id}-name`} name="name" type="text" autoComplete="name" required className="field" />
        </div>
        <div>
          <label htmlFor={`${id}-topic`} className="block mb-2 font-semibold">What do you need?</label>
          <select id={`${id}-topic`} name="topic" className="field">
            {enquiryTopics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="block mb-2 font-semibold">Tell us about it</label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={4}
          required
          placeholder="What takes your team too much time today?"
          className="field resize-y"
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <button type="submit" value="whatsapp" className="btn btn-brand">Send on WhatsApp</button>
        <button type="submit" value="email" className="btn btn-quiet">Send by email</button>
      </div>
    </form>
  );
}
