'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const services = [
  {
    id: 'virtual',
    icon: 'VideoCameraIcon' as const,
    title: 'Virtual Hair Consult',
    duration: '45 min',
    price: '$65',
    description: 'One-on-one video call with a specialist. We review your hair history, current products, and goals — then build your custom routine.',
    includes: ['Personalized routine plan', 'Product recommendations', 'Follow-up PDF guide', '14-day email support'],
    popular: true,
  },
  {
    id: 'scalp',
    icon: 'MagnifyingGlassIcon' as const,
    title: 'Scalp Analysis',
    duration: '30 min',
    price: '$45',
    description: 'Deep dive into scalp health. We identify dryness, excess oil, buildup, or irritation — and build a targeted scalp care protocol.',
    includes: ['Scalp health assessment', 'Targeted product picks', 'Scalp routine PDF', '7-day check-in'],
    popular: false,
  },
  {
    id: 'routine',
    icon: 'ClipboardDocumentListIcon' as const,
    title: 'Routine Builder',
    duration: '60 min',
    price: '$85',
    description: 'A full deep-dive session where we review every product you currently use, eliminate what&apos;s working against you, and build a complete new routine.',
    includes: ['Full product audit', 'Complete custom routine', 'Shopping list under $100', '30-day follow-up call'],
    popular: false,
  },
];

interface ServicesSectionProps {
  onSelect?: (id: string) => void;
  selected?: string;
}

export default function ServicesSection({ onSelect, selected }: ServicesSectionProps) {
  const [active, setActive] = useState(selected || 'virtual');

  const handleSelect = (id: string) => {
    setActive(id);
    onSelect?.(id);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <span className="section-num">01/</span>
          <div className="w-8 h-px bg-primary" />
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-foreground uppercase">
            Choose Your Service
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => handleSelect(service.id)}
              className={`text-left rounded-4xl p-8 border-2 transition-all duration-300 space-y-6 ${
                active === service.id
                  ? 'border-primary bg-primary/5' :'border-border bg-card hover:border-primary/40'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                    active === service.id ? 'bg-primary' : 'bg-secondary'
                  }`}
                >
                  <Icon
                    name={service.icon}
                    size={22}
                    variant="outline"
                    className={active === service.id ? 'text-primary-foreground' : 'text-primary'}
                  />
                </div>
                {service.popular && (
                  <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary text-primary-foreground">
                    Popular
                  </span>
                )}
              </div>

              {/* Title */}
              <div className="space-y-1">
                <h3 className="text-xl font-black text-foreground tracking-tight">{service.title}</h3>
                <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-muted-foreground">
                  <span>{service.duration}</span>
                  <span>·</span>
                  <span className="text-primary text-base font-black">{service.price}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>

              {/* Includes */}
              <ul className="space-y-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground font-medium">
                    <Icon name="CheckIcon" size={14} variant="outline" className="text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Select Indicator */}
              <div
                className={`flex items-center gap-2 text-xs font-black uppercase tracking-widest transition-colors ${
                  active === service.id ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                    active === service.id ? 'border-primary bg-primary' : 'border-border'
                  }`}
                >
                  {active === service.id && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
                {active === service.id ? 'Selected' : 'Select'}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}