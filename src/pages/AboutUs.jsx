import React from 'react';
import ValanamName from '../components/ValanamName';

export default function AboutUs() {
  return (
    <div className="pt-[135px] md:pt-[155px] pb-[100px] md:pb-[120px] relative overflow-hidden">
      {/* Subtle ambient radial glow matching StorySection */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 25%, rgba(201, 132, 58, 0.05) 0%, transparent 65%)',
        }}
      />

      <div className="max-w-[1150px] mx-auto px-6 relative z-[1]">
        {/* Page Header */}
        <header className="text-center flex flex-col items-center mb-14 md:mb-20">
          <span className="reveal font-inter text-[0.78rem] tracking-[0.28em] text-amber/80 uppercase mb-3">
            About Us
          </span>
          <h1 className="reveal reveal-d1 font-playfair italic text-[clamp(2.4rem,5vw,4.2rem)] text-amber leading-[1.15] mb-5">
            The Vision Behind <ValanamName />
          </h1>
          <div className="reveal reveal-d2 w-[80px] h-[1px] bg-amber/40"></div>
        </header>

        {/* Founder Split Layout */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Founder Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center lg:sticky lg:top-[130px]">
            <div className="w-full max-w-[440px] rounded-[12px] overflow-hidden border border-royalLine/25 bg-clay/20 shadow-[0_24px_60px_rgba(0,0,0,0.5)] gallery-hover-card">
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src="/founder-1.jpeg"
                  alt="G. Trinath, Founder & Culinary Visionary at Valanam™ Kitchen"
                  className="reveal w-full h-full object-cover object-[45%_20%]"
                />
              </div>
              <div className="px-6 py-4 bg-[#140d05]/90 border-t border-royalLine/15 text-center">
                <p className="font-playfair text-[1.1rem] text-parchment tracking-wide">
                  G. Trinath
                </p>
                <p className="font-inter text-[0.72rem] tracking-[0.16em] uppercase text-amber/85 mt-1">
                  Founder &amp; Culinary Visionary
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Story & Philosophy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="reveal">
              <h2 className="font-playfair text-[clamp(2rem,3.5vw,3rem)] text-parchment font-normal leading-[1.15]">
                G. Trinath
              </h2>
              <p className="font-playfair italic text-[clamp(1rem,1.7vw,1.25rem)] text-amber mt-2 mb-6 leading-[1.5]">
                Founder &amp; Culinary Visionary — <ValanamName />, A Fabled Kitchen
              </p>
              <div className="w-[60px] h-[1px] bg-amber/40 mb-8"></div>
            </div>

            <div className="font-playfair text-[clamp(1rem,1.45vw,1.12rem)] leading-[1.9] text-parchment/90 space-y-6">
              <p className="reveal reveal-d1">
                With a professional journey shaped by the discipline, creativity, and precision of luxury hospitality, G. Trinath is the founder of <ValanamName /> — A Fabled Kitchen.
              </p>

              <p className="reveal reveal-d2">
                A former Executive Chef at Novotel Hyderabad, Trinath brings with him an understanding of professional culinary operations, refined food experiences, and the art of creating memorable moments through hospitality.
              </p>

              <p className="reveal reveal-d3">
                His vision for <ValanamName /> goes beyond serving food. It is rooted in the belief that every meal should have a story, every space should have a character, and every guest should feel a sense of belonging.
              </p>

              <p className="reveal">
                Drawing inspiration from culinary craftsmanship, thoughtful presentation, and the warmth of traditional hospitality, he established <ValanamName /> as a place where food meets storytelling and dining becomes an experience.
              </p>

              {/* Philosophy Pull Quote */}
              <blockquote className="reveal my-8 py-4 pl-5 border-l-2 border-amber/60 bg-amber/[0.03] rounded-r-[6px]">
                <p className="italic text-[clamp(1.1rem,1.8vw,1.35rem)] text-amber leading-[1.65]">
                  At <ValanamName />, his philosophy is simple: Create with passion, serve with purpose, and make every experience worth remembering.
                </p>
              </blockquote>

              {/* Closing Statement */}
              <div className="reveal pt-6 mt-4 border-t border-royalLine/20">
                <p className="font-playfair italic text-[clamp(1.15rem,1.9vw,1.4rem)] text-parchment leading-[1.65]">
                  <ValanamName /> is not just a kitchen. It is a story told through food, people, and experiences.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
