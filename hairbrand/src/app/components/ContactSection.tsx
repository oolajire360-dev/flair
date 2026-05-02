'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const faqs = [
  {
    q: 'Which products work for relaxed hair?',
    a: 'All of our products are safe for relaxed hair. The Deep Moisture Mask and Sealing Butter are especially popular with our relaxed hair community for maintaining softness between touch-ups.',
  },
  {
    q: 'Are your ingredients 100% clean?',
    a: 'Yes. We formulate without sulfates, parabens, mineral oil, or synthetic fragrance. Every ingredient is listed on our website with sourcing notes.',
  },
  {
    q: 'How does the virtual consultation work?',
    a: 'You book a 45-minute video call with one of our hair specialists. They review your hair history, current routine, and goals — then send you a personalized product and routine plan within 24 hours.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'We currently ship to the US, Canada, UK, and select Caribbean islands. International shipping is expanding — join our waitlist to be notified when we reach your country.',
  },
];

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="contact" className="py-20 bg-[#1A0A0C]">
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA Banner */}
        <div className="bg-primary rounded-5xl p-12 md:p-20 text-center space-y-8 relative overflow-hidden mb-20">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-white/5 rounded-full blur-[80px]" />
          <div className="relative z-10 space-y-4">
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary-foreground/50">
              Ready to transform your hair?
            </p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-primary-foreground italic leading-tight">
              Start Your<br />Journey.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <a
              href="/shop"
              className="bg-primary-foreground text-primary px-10 py-4 rounded-full font-black uppercase tracking-[0.2em] text-sm hover:bg-secondary transition-all shadow-2xl"
            >
              Shop Now
            </a>
            <a
              href="/booking"
              className="border-2 border-primary-foreground/30 text-primary-foreground px-10 py-4 rounded-full font-black uppercase tracking-[0.2em] text-sm hover:border-primary-foreground/80 transition-all"
            >
              Book Consult
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
                FAQs
              </span>
            </div>
            <h2 className="text-4xl font-black tracking-tighter text-white uppercase leading-tight">
              Got<br />Questions?
            </h2>
            <p className="text-white/40 leading-relaxed">
              Can&apos;t find your answer here? Email us at{' '}
              <a
                href="mailto:hello@hairbrand.com"
                className="text-primary hover:text-accent transition-colors"
              >
                hello@hairbrand.com
              </a>
            </p>
          </div>

          <div className="md:col-span-8 space-y-3">
            {faqs?.map((faq, i) => (
              <div
                key={i}
                className="border border-white/10 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left group"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-black text-white text-base group-hover:text-primary transition-colors pr-4">
                    {faq?.q}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary transition-colors">
                    <Icon
                      name={openFaq === i ? 'MinusIcon' : 'PlusIcon'}
                      size={16}
                      variant="outline"
                      className="text-white/60"
                    />
                  </div>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6">
                    <p className="text-white/50 leading-relaxed">{faq?.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}