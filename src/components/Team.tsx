'use client';

import { CalendarPlus } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import { useBooking } from '@/context/BookingContext';
import { STAFF } from '@/data/staff';
import SectionHead from '@/components/SectionHead';
import BlurFade from '@/components/magic/blur-fade';
import Tilt from '@/components/magic/tilt';

/* Each specialist's signature service (ids from data/services.ts): hair, makeup, skin, nails. */
const SIGNATURE = [1, 7, 5, 9];

export default function Team() {
  const { t, nm } = useLang();
  const { chooseService } = useBooking();
  const team = STAFF.map((st) => ({ id: st.id, img: st.img, name: nm(st.name), role: nm(st.role), exp: nm(st.exp) }));

  return (
    <section id="team" className="relative bg-inset py-24 md:py-36">
      <div className="wrap">
        <SectionHead eyebrow={t('teamEyebrow')} title={t('teamTitle')} em={t('teamEm')} sub={t('teamSub')} className="mb-16 md:mb-24" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-14 lg:grid-cols-4 lg:gap-x-8">
          {team.map((m, i) => (
            <BlurFade key={m.name} delay={i * 0.09} className={i % 2 === 1 ? 'lg:mt-14' : ''}>
              <figure className="group text-center">
                <Tilt max={6}>
                  <div className="relative">
                    <span
                      aria-hidden
                      className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-t-full border border-accent/25 transition-all duration-700 group-hover:translate-x-3.5 group-hover:translate-y-3.5 group-hover:border-accent/70 rtl:-translate-x-2.5 rtl:group-hover:-translate-x-3.5"
                    />
                    <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-raised">
                      <img
                        src={m.img}
                        alt={m.name}
                        width={600}
                        height={800}
                        loading="lazy"
                        className="h-full w-full object-cover grayscale-[40%] transition duration-1000 ease-out group-hover:scale-105 group-hover:grayscale-0"
                      />
                      {/* Pointer-following glare */}
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        style={{ background: 'radial-gradient(420px circle at var(--gx,50%) var(--gy,30%), rgb(255 240 210 / 0.18), transparent 45%)' }}
                      />
                      <button
                        type="button"
                        onClick={() => chooseService(SIGNATURE[i], true, m.id)}
                        aria-label={`${t('teamBook')} — ${m.name}`}
                        className="btn-primary absolute bottom-3 end-3 flex h-10 items-center gap-0 rounded-full px-3 text-small font-medium transition-[gap] duration-500 group-hover:gap-2 md:bottom-4 md:end-4 md:h-11 md:px-3.5"
                      >
                        <CalendarPlus size={16} />
                        <span className="max-w-0 overflow-hidden whitespace-nowrap transition-[max-width] duration-500 group-hover:max-w-[140px]">
                          {t('teamBook')}
                        </span>
                      </button>
                    </div>
                  </div>
                </Tilt>
                <figcaption className="pt-7">
                  <b className="block font-display text-[1.35rem] font-normal leading-[1.5] text-ink md:text-[1.5rem]">{m.name}</b>
                  <span className="mt-1 block text-[0.84rem] text-accent">{m.role}</span>
                  <span className="mt-0.5 block text-[0.78rem] text-subtle">{m.exp}</span>
                </figcaption>
              </figure>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
