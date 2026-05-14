'use client';

import { useState, type FormEvent } from 'react';
import Button from '@/components/ui/Button';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  interest: string;
  destination: string;
  message: string;
}

const interests = [
  { value: '', label: 'Select your interest' },
  { value: 'study-abroad',        label: 'Study Abroad' },
  { value: 'business-migration',  label: 'Business Migration' },
  { value: 'immigration',         label: 'Immigration Services' },
  { value: 'investment',          label: 'Investment Visa' },
];

const destinations = [
  { value: '', label: 'Select destination (optional)' },
  { value: 'canada',    label: 'Canada' },
  { value: 'uk',        label: 'United Kingdom' },
  { value: 'australia', label: 'Australia' },
  { value: 'ireland',   label: 'Ireland' },
  { value: 'usa',       label: 'USA' },
  { value: 'germany',   label: 'Germany' },
  { value: 'malaysia',  label: 'Malaysia' },
  { value: 'turkey',    label: 'Turkey' },
];

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', interest: '', destination: '', message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name || !form.email || !form.interest || !form.message) return;

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl bg-brand-teal p-10 text-center">
        <CheckCircle size={48} className="text-brand-ink mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-tight font-bold text-2xl text-brand-ink mb-2">Message sent!</h3>
        <p className="text-brand-ink/70 mb-6">
          We&apos;ll be in touch within 1 business day to schedule your free assessment.
        </p>
        <Button
          variant="dark"
          onClick={() => {
            setStatus('idle');
            setForm({ name: '', email: '', phone: '', interest: '', destination: '', message: '' });
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {status === 'error' && (
        <div className="flex items-center gap-3 rounded-xl bg-brand-rose/10 border border-brand-rose/20 p-4">
          <AlertCircle size={18} className="text-brand-rose shrink-0" aria-hidden="true" />
          <p className="text-sm text-brand-ink/80">
            Something went wrong. Please try again or email us at{' '}
            <a href="mailto:info@avivaconsultants.com" className="underline">
              info@avivaconsultants.com
            </a>
          </p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-brand-ink mb-1.5">
            Full Name <span className="text-brand-rose" aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full rounded-xl border border-brand-ink/15 bg-brand-paper px-4 py-3 text-sm text-brand-ink placeholder:text-brand-ink/30 focus:outline-none focus:ring-2 focus:ring-brand-ink focus:ring-offset-2 transition-shadow"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brand-ink mb-1.5">
            Email <span className="text-brand-rose" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-brand-ink/15 bg-brand-paper px-4 py-3 text-sm text-brand-ink placeholder:text-brand-ink/30 focus:outline-none focus:ring-2 focus:ring-brand-ink focus:ring-offset-2 transition-shadow"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-brand-ink mb-1.5">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="+1 (555) 000-0000"
          className="w-full rounded-xl border border-brand-ink/15 bg-brand-paper px-4 py-3 text-sm text-brand-ink placeholder:text-brand-ink/30 focus:outline-none focus:ring-2 focus:ring-brand-ink focus:ring-offset-2 transition-shadow"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="interest" className="block text-sm font-medium text-brand-ink mb-1.5">
            I&apos;m interested in <span className="text-brand-rose" aria-hidden="true">*</span>
          </label>
          <select
            id="interest"
            name="interest"
            required
            value={form.interest}
            onChange={handleChange}
            className="w-full rounded-xl border border-brand-ink/15 bg-brand-paper px-4 py-3 text-sm text-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-ink focus:ring-offset-2 transition-shadow"
          >
            {interests.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="destination" className="block text-sm font-medium text-brand-ink mb-1.5">
            Target Destination
          </label>
          <select
            id="destination"
            name="destination"
            value={form.destination}
            onChange={handleChange}
            className="w-full rounded-xl border border-brand-ink/15 bg-brand-paper px-4 py-3 text-sm text-brand-ink focus:outline-none focus:ring-2 focus:ring-brand-ink focus:ring-offset-2 transition-shadow"
          >
            {destinations.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-brand-ink mb-1.5">
          Message <span className="text-brand-rose" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your goals, current qualifications, and timeline..."
          className="w-full rounded-xl border border-brand-ink/15 bg-brand-paper px-4 py-3 text-sm text-brand-ink placeholder:text-brand-ink/30 focus:outline-none focus:ring-2 focus:ring-brand-ink focus:ring-offset-2 transition-shadow resize-none"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full justify-center"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </Button>

      <p className="text-xs text-brand-ink/40 text-center">
        We typically respond within 1 business day. Your information is never shared.
      </p>
    </form>
  );
}
