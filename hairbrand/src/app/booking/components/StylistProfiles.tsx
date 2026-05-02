import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const stylists = [
{
  name: 'Zara Thompson',
  title: 'Natural Hair Specialist',
  specialties: ['4C Hair', 'LOC Method', 'Scalp Health'],
  experience: '8 years',
  consultations: '1,200+',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_191c1ddbc-1772894643557.png",
  alt: 'Zara Thompson, natural hair specialist, warm studio portrait, confident expression'
},
{
  name: 'Naomi Baptiste',
  title: 'Protective Style Expert',
  specialties: ['Braids & Locs', 'Transitioning', 'Growth Retention'],
  experience: '6 years',
  consultations: '950+',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1609434fa-1763293534306.png",
  alt: 'Naomi Baptiste, protective style expert, professional headshot with natural hair'
},
{
  name: 'Aaliyah Mensah',
  title: 'Scalp & Wellness Specialist',
  specialties: ['Scalp Analysis', 'Relaxed Hair', 'Color-Treated'],
  experience: '10 years',
  consultations: '2,100+',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1edd3d73f-1763299918737.png",
  alt: 'Aaliyah Mensah, scalp specialist, elegant professional portrait with braided style'
}];


export default function StylistProfiles() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-14">
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <span className="section-num">03/</span>
              <div className="w-8 h-px bg-primary" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-foreground uppercase leading-tight">
              Meet Your<br />
              <span className="text-primary">Specialists</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-xs leading-relaxed">
            Every specialist is a Black woman with lived experience and professional training in Afro-textured hair.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stylists?.map((stylist) =>
          <div
            key={stylist?.name}
            className="group bg-card rounded-4xl overflow-hidden border border-border product-card">
            
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <AppImage
                src={stylist?.image}
                alt={stylist?.alt}
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0C]/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-black text-white text-xl tracking-tight">{stylist?.name}</h3>
                  <p className="text-primary text-xs font-black uppercase tracking-widest mt-0.5">
                    {stylist?.title}
                  </p>
                </div>
              </div>

              {/* Info */}
              <div className="p-6 space-y-5">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-secondary rounded-2xl p-4 border border-border">
                    <p className="font-black text-foreground text-lg">{stylist?.experience}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Experience
                    </p>
                  </div>
                  <div className="bg-secondary rounded-2xl p-4 border border-border">
                    <p className="font-black text-foreground text-lg">{stylist?.consultations}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                      Consults
                    </p>
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2">
                  {stylist?.specialties?.map((spec) =>
                <span
                  key={spec}
                  className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-primary/10 text-primary border border-primary/20">
                  
                      {spec}
                    </span>
                )}
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-full border-2 border-border text-xs font-black uppercase tracking-widest text-foreground hover:border-primary hover:text-primary transition-all duration-200">
                  <Icon name="CalendarIcon" size={14} variant="outline" />
                  Book with {stylist?.name?.split(' ')?.[0]}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}