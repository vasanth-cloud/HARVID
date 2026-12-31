import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Mic, PhoneOff, SendHorizontal, X } from 'lucide-react';
import { companyDetails } from '../data/harvidData';
import { assistantUrl } from './config';
import { startVoiceCall } from './voiceCall';

const starters = [
  'What can an AI agent do for my business?',
  'What is MCP?',
  'Can you build my website?'
];

const callProblems = {
  mic: 'We could not use your microphone. Allow it in your browser settings, or type your question here.',
  limit: 'Voice calls are full for now. You can type here, or message us on WhatsApp.',
  unavailable: 'The voice call could not connect. You can type here, or message us on WhatsApp.'
};

const callLabels = { connecting: 'Connecting…', listening: 'Listening', speaking: 'Speaking' };

let nextId = 0;
const newMessage = (role, text) => ({ id: (nextId += 1), role, text });

function whatsappLink(messages) {
  const asked = messages.filter((m) => m.role === 'user').map((m) => m.text.trim()).join('\n').slice(0, 1200);
  const text = asked
    ? `Hi HARVID, I was talking to your website assistant. I said:\n${asked}`
    : 'Hi HARVID, I would like to talk about a project.';
  return `https://wa.me/${companyDetails.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function CallBar({ call, state, onEnd }) {
  const bars = useRef(null);

  useEffect(() => {
    let frame = 0;
    const draw = () => {
      const level = call.getLevel();
      [...bars.current.children].forEach((bar, i) => {
        bar.style.transform = `scaleY(${0.15 + level * (1 - Math.abs(i - 2) * 0.25)})`;
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [call]);

  return (
    <div className="flex items-center gap-4 bg-brand text-white p-4">
      <div ref={bars} className="flex items-center gap-1 h-9" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} className="w-1.5 h-full bg-white" />)}
      </div>
      <p role="status" className="flex-1 font-semibold">{callLabels[state]}</p>
      <button type="button" onClick={onEnd} className="btn bg-white text-[#171315]">
        <PhoneOff className="w-5 h-5" aria-hidden="true" />
        End call
      </button>
    </div>
  );
}

export default function Assistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const [problem, setProblem] = useState('');
  const [call, setCall] = useState(null);
  const [callState, setCallState] = useState('connecting');
  const launcher = useRef(null);
  const input = useRef(null);
  const log = useRef(null);
  const activeCall = useRef(null);

  useEffect(() => () => activeCall.current?.stop(), []);
  useEffect(() => { if (isOpen) input.current?.focus(); }, [isOpen]);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, problem, isOpen]);

  // Adds streamed text to the last message, or starts a new one when the speaker changes
  const append = (role, text) => setMessages((all) => {
    const last = all.at(-1);
    if (last?.role !== role) return [...all, newMessage(role, text.trimStart())];
    return [...all.slice(0, -1), { ...last, text: last.text + text }];
  });

  const close = () => {
    activeCall.current?.stop();
    setIsOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  };

  const send = async (text) => {
    const question = text.trim();
    if (!question || isReplying) return;
    // A failed question stays in the list, so join it with the retry to keep turns alternating
    const last = messages.at(-1);
    const history = last?.role === 'user'
      ? [...messages.slice(0, -1), { ...last, text: `${last.text}\n${question}` }]
      : [...messages, newMessage('user', question)];
    setMessages(history);
    setDraft('');
    setProblem('');
    setIsReplying(true);
    try {
      const response = await fetch(`${assistantUrl}/api/assistant/chat`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: history.map(({ role, text: body }) => ({ role, text: body })) })
      });
      if (!response.ok) throw new Error(response.status === 429 ? 'limit' : 'unavailable');
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let received = false;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) { received = true; append('assistant', value); }
      }
      if (!received) throw new Error('unavailable');
    } catch (error) {
      setProblem(error.message === 'limit'
        ? 'You have reached the chat limit for now. Message us on WhatsApp and a founder will reply.'
        : 'The assistant could not reply. Try again, or message us on WhatsApp.');
    } finally {
      setIsReplying(false);
    }
  };

  const startCall = () => {
    setProblem('');
    setCallState('connecting');
    const started = startVoiceCall({
      history: messages.slice(-12),
      onState: setCallState,
      onTranscript: append,
      onEnd: (reason) => {
        activeCall.current = null;
        setCall(null);
        setProblem(callProblems[reason] || '');
      }
    });
    activeCall.current = started;
    setCall(started);
  };

  if (!isOpen) {
    return (
      <button
        ref={launcher}
        type="button"
        onClick={() => setIsOpen(true)}
        className="btn btn-brand fixed z-30 bottom-5 right-5"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        Ask HARVID AI
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label="HARVID AI assistant"
      onKeyDown={(e) => { if (e.key === 'Escape') close(); }}
      className="fixed z-50 inset-0 sm:inset-auto sm:bottom-5 sm:right-5 sm:w-[26rem] sm:h-[min(42rem,calc(100dvh-2.5rem))] flex flex-col bg-surface text-ink sm:border border-line"
    >
      <header className="flex items-center gap-3 pl-5 pr-2 py-2 border-b border-line">
        <img src="/harvid-emblem-clean.png" alt="" className="h-7 w-auto" />
        <h2 className="flex-1 text-lg font-bold">HARVID AI</h2>
        <button type="button" onClick={close} aria-label="Close assistant" className="w-11 h-11 grid place-items-center text-muted hover:text-ink">
          <X className="w-6 h-6" aria-hidden="true" />
        </button>
      </header>

      <div ref={log} role="log" className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-4">
        {messages.length === 0 && !call && (
          <div>
            <p className="text-2xl font-bold leading-tight tracking-tight">Tell us what you want to build or automate.</p>
            <p className="mt-2 text-muted">Type or talk, in English, தமிழ் or हिन्दी.</p>
            <ul className="mt-6 border-t border-line">
              {starters.map((text) => (
                <li key={text} className="border-b border-line">
                  <button type="button" onClick={() => send(text)} className="w-full py-3 text-left font-semibold hover:text-accent">{text}</button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {messages.map((message) => (
          <div key={message.id} className={message.role === 'user' ? 'flex justify-end' : ''}>
            <p className={`whitespace-pre-wrap break-words leading-relaxed ${message.role === 'user' ? 'max-w-[85%] bg-raised px-4 py-2.5' : ''}`}>
              <span className="sr-only">{message.role === 'user' ? 'You: ' : 'HARVID AI: '}</span>
              {message.text}
            </p>
          </div>
        ))}
        {isReplying && messages.at(-1)?.role === 'user' && <p className="text-muted">Thinking…</p>}
        {problem && <p role="alert" className="border-l-4 border-brand pl-3 font-medium">{problem}</p>}
      </div>

      {call ? (
        <CallBar call={call} state={callState} onEnd={() => call.stop()} />
      ) : (
        <div className="p-4 pb-2 border-t border-line">
          <button type="button" onClick={startCall} disabled={isReplying} className="btn btn-brand w-full disabled:opacity-60">
            <Mic className="w-5 h-5" aria-hidden="true" />
            Talk instead of typing
          </button>
          <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="mt-3 flex gap-2">
            <input
              ref={input}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={1000}
              aria-label="Your message"
              placeholder="Type your question"
              className="field flex-1 min-w-0"
            />
            <button type="submit" disabled={isReplying || !draft.trim()} aria-label="Send" className="w-12 shrink-0 grid place-items-center bg-raised hover:bg-line disabled:opacity-50">
              <SendHorizontal className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      <footer className="px-4 py-3 text-xs leading-relaxed text-muted">
        <a href={whatsappLink(messages)} target="_blank" rel="noopener noreferrer" className="block pb-1 text-sm font-semibold text-ink underline underline-offset-4 hover:text-accent">
          Continue on WhatsApp
        </a>
        AI can make mistakes. Messages and voice are processed by Google Gemini.
      </footer>
    </section>
  );
}
