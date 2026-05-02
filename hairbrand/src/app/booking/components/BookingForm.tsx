'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const times = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

const hairConcerns = [
  'Dryness & Breakage',
  'Slow Growth',
  'Scalp Irritation',
  'Transitioning',
  'Protective Styling',
  'Color-Treated Hair',
  'Thinning Edges',
  'Product Buildup',
];

function generateDates(): Array<{ day: string; date: string; full: string }> {
  return [
    { day: 'Mon', date: '5', full: 'May 5' },
    { day: 'Tue', date: '6', full: 'May 6' },
    { day: 'Wed', date: '7', full: 'May 7' },
    { day: 'Thu', date: '8', full: 'May 8' },
    { day: 'Fri', date: '9', full: 'May 9' },
    { day: 'Sat', date: '10', full: 'May 10' },
  ];
}

const dates = generateDates();

export default function BookingForm() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' });

  const toggleConcern = (c: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit — backend integration point
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="py-20 bg-secondary/30">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-8">
          <div className="w-20 h-20 rounded-full bg-primary mx-auto flex items-center justify-center">
            <Icon name="CheckIcon" size={36} variant="outline" className="text-primary-foreground" />
          </div>
          <h2 className="text-4xl font-black tracking-tighter text-foreground uppercase">
            You&apos;re booked!
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Your consultation is confirmed. Check your email at{' '}
            <span className="font-bold text-foreground">{form.email}</span> for your calendar invite and pre-consult questionnaire.
          </p>
          <div className="bg-card rounded-4xl p-8 border border-border text-left space-y-4">
            <h3 className="font-black text-foreground uppercase tracking-tight">What to prepare:</h3>
            <ul className="space-y-3">
              {[
                'Photos of your current hair in its natural state',
                'A list of products you currently use',
                'Your hair goals written out',
                'Any scalp concerns or sensitivities',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <Icon name="CheckCircleIcon" size={18} variant="outline" className="text-primary flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="section-num">02/</span>
          <div className="w-8 h-px bg-primary" />
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-foreground uppercase">
            Pick Your Time
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-12 gap-8">
          {/* Left — Date, Time, Concerns */}
          <div className="md:col-span-7 space-y-8">
            {/* Date Picker */}
            <div className="bg-card rounded-4xl p-8 border border-border space-y-5">
              <h3 className="font-black text-foreground uppercase tracking-tight text-sm">
                Select a Date — May 2026
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                {dates.map((d) => (
                  <button
                    type="button"
                    key={d.full}
                    onClick={() => setSelectedDate(d.full)}
                    className={`flex flex-col items-center gap-1 py-4 rounded-2xl border-2 transition-all duration-200 ${
                      selectedDate === d.full
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-70">
                      {d.day}
                    </span>
                    <span className="text-xl font-black">{d.date}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Picker */}
            <div className="bg-card rounded-4xl p-8 border border-border space-y-5">
              <h3 className="font-black text-foreground uppercase tracking-tight text-sm">
                Select a Time (EST)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {times.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`py-3 rounded-2xl border-2 text-sm font-black uppercase tracking-wide transition-all duration-200 ${
                      selectedTime === t
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Hair Concerns */}
            <div className="bg-card rounded-4xl p-8 border border-border space-y-5">
              <h3 className="font-black text-foreground uppercase tracking-tight text-sm">
                Your Main Hair Concerns (select all that apply)
              </h3>
              <div className="flex flex-wrap gap-3">
                {hairConcerns.map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => toggleConcern(c)}
                    className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all duration-200 ${
                      selectedConcerns.includes(c)
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border hover:border-primary/40'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Contact Info */}
          <div className="md:col-span-5 space-y-5">
            <div className="bg-card rounded-4xl p-8 border border-border space-y-5">
              <h3 className="font-black text-foreground uppercase tracking-tight text-sm">
                Your Information
              </h3>

              {[
                { label: 'Full Name', key: 'name', type: 'text', placeholder: 'Your name' },
                { label: 'Email Address', key: 'email', type: 'email', placeholder: 'your@email.com' },
                { label: 'Phone (optional)', key: 'phone', type: 'tel', placeholder: '+1 (555) 000-0000' },
              ].map((field) => (
                <div key={field.key} className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-foreground">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  />
                </div>
              ))}

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-foreground">
                  Anything else we should know?
                </label>
                <textarea
                  rows={4}
                  placeholder="Hair history, specific concerns, what you&apos;ve tried before..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
                />
              </div>
            </div>

            {/* Summary + Submit */}
            <div className="bg-[#1A0A0C] rounded-4xl p-8 space-y-5 border border-white/5">
              <h3 className="font-black text-white uppercase tracking-tight text-sm">
                Booking Summary
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/40">Date</span>
                  <span className="font-bold text-white">{selectedDate || '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Time</span>
                  <span className="font-bold text-white">{selectedTime || '—'}</span>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3">
                  <span className="text-white/40">Total</span>
                  <span className="font-black text-primary text-lg">$65</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={!selectedDate || !selectedTime || !form.name || !form.email}
                className="w-full bg-primary text-primary-foreground py-4 rounded-full font-black uppercase tracking-widest text-sm hover:bg-accent transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Confirm Booking
              </button>
              <p className="text-[10px] text-white/30 text-center leading-relaxed">
                Free cancellation up to 24 hours before your appointment. Secure checkout.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}