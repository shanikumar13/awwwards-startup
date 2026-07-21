'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

const budgets = ['< $25k', '$25k – $75k', '$75k – $150k', '$150k+'];

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [budget, setBudget] = useState(budgets[1]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setError('');

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      company: String(data.get('company') || '').trim() || null,
      budget,
      message: String(data.get('message') || '').trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus('error');
      setError('Please fill in your name, email, and message.');
      return;
    }

    if (isSupabaseConfigured) {
      const { error: dbError } = await supabase
        .from('contact_submissions')
        .insert(payload);
      if (dbError) {
        setStatus('error');
        setError('Something went wrong. Please email hello@noctis.studio directly.');
        return;
      }
    }

    setStatus('success');
    form.reset();
    setBudget(budgets[1]);
  };

  return (
    <section id="contact" className="py-24 md:py-40 bg-ink text-bone rounded-t-[2rem] md:rounded-t-[4rem]">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-bone/50">
              (07) — Start Something
            </span>
            <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tightest">
              Let&apos;s make <br />
              <span className="italic text-accent">something</span> <br />
              memorable.
            </h2>
            <p className="mt-8 text-bone/60 leading-relaxed max-w-md">
              Tell us about the brand, the audience, and the ambition. We reply to every
              serious inquiry within two business days.
            </p>
            <div className="mt-12 space-y-3 font-mono text-sm">
              <a
                href="mailto:hello@noctis.studio"
                className="block link-underline text-bone/80"
                data-cursor="link"
              >
                hello@noctis.studio
              </a>
              <a
                href="tel:+10000000000"
                className="block link-underline text-bone/80"
                data-cursor="link"
              >
                +1 (000) 000-0000
              </a>
              <div className="text-bone/40 text-xs uppercase tracking-widest pt-4">
                Remote · Worldwide
              </div>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-start justify-center rounded-lg border border-bone/15 p-10">
                <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mb-6">
                  <Check className="w-6 h-6 text-bone" />
                </div>
                <h3 className="font-display text-3xl md:text-4xl tracking-tightest">
                  Message received.
                </h3>
                <p className="mt-3 text-bone/60 max-w-sm">
                  Thanks for reaching out. We will be in touch within two business days.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-8 font-mono text-xs uppercase tracking-widest link-underline text-bone/80"
                  data-cursor="link"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Field label="Your name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <Field label="Company (optional)" name="company" />

                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest text-bone/50">
                    Budget range
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`font-mono text-xs uppercase tracking-widest px-4 py-2.5 rounded-full border transition-colors ${
                          budget === b
                            ? 'bg-accent border-accent text-bone'
                            : 'border-bone/20 text-bone/60 hover:border-bone/40'
                        }`}
                        data-cursor="hover"
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="font-mono text-[10px] uppercase tracking-widest text-bone/50"
                  >
                    Tell us about your project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="mt-3 w-full bg-transparent border-b border-bone/20 py-3 text-bone placeholder:text-bone/30 focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="What are you building, and what does success look like?"
                    data-cursor="text"
                  />
                </div>

                {status === 'error' && (
                  <p className="font-mono text-xs text-accent-soft">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group inline-flex items-center gap-3 rounded-full bg-bone text-ink px-8 py-4 font-mono text-xs uppercase tracking-widest hover:bg-accent hover:text-bone transition-colors disabled:opacity-60"
                  data-cursor="link"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Sending
                    </>
                  ) : (
                    <>
                      Send Inquiry
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = 'text',
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="font-mono text-[10px] uppercase tracking-widest text-bone/50"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-3 w-full bg-transparent border-b border-bone/20 py-3 text-bone placeholder:text-bone/30 focus:outline-none focus:border-accent transition-colors"
        data-cursor="text"
      />
    </div>
  );
}
