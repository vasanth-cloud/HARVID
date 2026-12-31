import React, { useId, useState } from 'react';
import { companyDetails, enquiryFormKey, enquiryTopics } from '../../data/harvidData';

async function sendEmail(data) {
  const body = new FormData();
  body.append('access_key', enquiryFormKey);
  body.append('subject', `Website enquiry from ${data.get('name')}`);
  for (const field of ['name', 'email', 'topic', 'message']) body.append(field, data.get(field));
  if (data.get('botcheck')) body.append('botcheck', 'true');
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST', body, signal: AbortSignal.timeout(20000)
  });
  if (!response.ok || !(await response.json()).success) throw new Error(`Status ${response.status}`);
}

// The site has no backend. Email goes out through Web3Forms. WhatsApp only opens with
// the message filled in, so its confirmation must say that they still have to press send.
export default function EnquiryForm({ onSent }) {
  const id = useId();
  const [isSending, setIsSending] = useState(false);
  const [problem, setProblem] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setProblem('');

    if (e.nativeEvent.submitter?.value === 'email') {
      // Only an emailed enquiry needs an address, because WhatsApp shows who sent it
      if (!data.get('email').trim()) {
        setProblem('Add your email address so we can reply to you.');
        form.elements.email.focus();
        return;
      }
      setIsSending(true);
      try {
        await sendEmail(data);
        form.reset();
        onSent('Your enquiry has been sent. We will reply by email.');
      } catch (error) {
        console.error('Enquiry email failed', error);
        setProblem(`Your enquiry was not sent. Try again, use WhatsApp, or email ${companyDetails.contact.email}.`);
      } finally {
        setIsSending(false);
      }
      return;
    }

    const text = [
      `Hi HARVID, I'm ${data.get('name')}.`,
      `I need: ${data.get('topic')}`,
      '',
      data.get('message')
    ].join('\n');

    const url = `https://wa.me/${companyDetails.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onSent('Your message is ready in WhatsApp. Press send there to reach us.');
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
        <label htmlFor={`${id}-email`} className="block mb-2 font-semibold">
          Your email <span className="font-normal text-muted">(needed to send by email)</span>
        </label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" className="field" />
      </div>
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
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
      {problem && <p role="alert" className="border-l-4 border-brand pl-3 font-medium">{problem}</p>}
      <div className="flex flex-col sm:flex-row gap-3">
        <button type="submit" value="whatsapp" className="btn btn-brand">Send on WhatsApp</button>
        <button type="submit" value="email" disabled={isSending} className="btn btn-quiet disabled:opacity-60">
          {isSending ? 'Sending…' : 'Send by email'}
        </button>
      </div>
    </form>
  );
}
