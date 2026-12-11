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
                With a distinguished professional journey spanning <strong className="font-medium text-parchment">15 years in the hospitality industry</strong>, shaped by culinary discipline, creativity, and the precision of luxury hospitality, <strong className="font-medium text-parchment">G. Trinath</strong> is the visionary founder behind <strong className="font-medium text-parchment"><ValanamName /> — A Fabled Kitchen</strong>.
              </p>

              <p className="reveal reveal-d2">
                A hospitality professional with a <strong className="font-medium text-parchment">B.Sc. in Hotel Management</strong>, Trinath has built his expertise through years of hands-on experience in professional kitchens and luxury hospitality establishments. Over the course of his 15-year career, he has dedicated <strong className="font-medium text-parchment">9 years to the role of Sous Chef</strong>, further advancing his culinary journey to become an <strong className="font-medium text-parchment">Executive Chef at Novotel Hyderabad</strong>.
              </p>

              <p className="reveal reveal-d3">
                His extensive experience has equipped him with a deep understanding of professional kitchen operations, culinary craftsmanship, menu innovation, team leadership, and the art of delivering exceptional dining experiences.
              </p>

              <p className="reveal">
                For Trinath, cooking extends far beyond ingredients and flavours. It is an art of expression, hospitality is an emotion, and every dining experience is an opportunity to create something meaningful.
              </p>

              <p className="reveal">
                Driven by a passion for culinary storytelling and a deep appreciation for traditional hospitality, he envisioned <ValanamName /> as more than just a restaurant. It is a space where flavours carry memories, every dish has a story, and every corner reflects a distinct character.
              </p>

              <p className="reveal">
                Blending years of professional expertise with creativity, traditional influences, and refined culinary techniques, Trinath strives to create an atmosphere where food, culture, and storytelling come together to offer guests an experience that extends beyond the dining table.
              </p>

              <p className="reveal">
                His philosophy is simple yet profound:
              </p>

              {/* Philosophy Pull Quote */}
              <blockquote className="reveal my-8 py-4 pl-5 border-l-2 border-amber/60 bg-amber/[0.03] rounded-r-[6px]">
                <p className="italic font-medium text-[clamp(1.1rem,1.8vw,1.35rem)] text-amber leading-[1.65]">
                  Create with passion. Craft with precision. Serve with purpose. And make every experience worth remembering.
                </p>
              </blockquote>

              <p className="reveal">
                Under his vision, <strong className="font-medium text-parchment"><ValanamName /> — A Fabled Kitchen</strong> stands as an expression of culinary artistry, heartfelt hospitality, and the belief that the finest meals are not just tasted, but experienced.
              </p>

              {/* Closing Statement */}
              <div className="reveal pt-6 mt-4 border-t border-royalLine/20">
                <p className="font-playfair italic font-medium text-[clamp(1.15rem,1.9vw,1.4rem)] text-parchment leading-[1.65]">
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
