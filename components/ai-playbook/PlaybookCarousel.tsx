'use client';

// components/ai-playbook/PlaybookCarousel.tsx — stepped carousel of the "automating the brain" steps.
// Autoplays one step at a time; pauses on hover and stays still if the visitor prefers reduced motion.

import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import { A11y, Autoplay, Keyboard } from 'swiper/modules';
import 'swiper/css';
import { RxChevronLeft, RxChevronRight } from 'react-icons/rx';
import ConceptGraphic from '@/components/ai-playbook/ConceptGraphics';
import type { PlaybookStep } from '@/content/ai-playbook';

const navButton =
  'h-11 w-11 rounded-full bg-white/5 ring-1 ring-white/15 text-white flex items-center justify-center hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 transition';

export default function PlaybookCarousel({ steps }: { steps: PlaybookStep[] }) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!swiper) return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => (query.matches ? swiper.autoplay.stop() : swiper.autoplay.start());
    apply();
    query.addEventListener('change', apply);
    return () => query.removeEventListener('change', apply);
  }, [swiper]);

  return (
    <div className="w-full min-w-0">
      <Swiper
        modules={[A11y, Autoplay, Keyboard]}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.realIndex)}
        slidesPerView={1}
        spaceBetween={24}
        breakpoints={{ 768: { slidesPerView: 2 }, 1280: { slidesPerView: 3 } }}
        loop
        speed={700}
        autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        keyboard={{ enabled: true }}
        a11y={{ slideLabelMessage: 'Step {{index}} of {{slidesLength}}' }}
        className="w-full"
      >
        {steps.map((step, i) => (
          <SwiperSlide key={step.graphic} className="!h-auto">
            <article className="h-full flex flex-col rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 text-left">
              <div className="rounded-xl bg-violet-900/40 px-4 py-3">
                <ConceptGraphic name={step.graphic} />
              </div>
              <p className="mt-5 text-sm font-semibold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 self-start">
                STEP {String(i + 1).padStart(2, '0')}
              </p>
              <h2 className="mt-1 text-xl font-semibold text-white">{step.title}</h2>
              <p className="mt-2 text-gray-300 leading-relaxed">{step.body}</p>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-8 flex items-center justify-center gap-6">
        <button type="button" onClick={() => swiper?.slidePrev()} aria-label="Previous step" className={navButton}>
          <RxChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-2">
          {steps.map((step, i) => (
            <button
              key={step.graphic}
              type="button"
              onClick={() => swiper?.slideToLoop(i)}
              aria-label={`Go to step ${i + 1}: ${step.title}`}
              aria-current={i === active ? 'step' : undefined}
              className="p-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-6 bg-gradient-to-r from-purple-500 to-cyan-500' : 'w-2.5 bg-white/35'
                }`}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => swiper?.slideNext()} aria-label="Next step" className={navButton}>
          <RxChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
