'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FRAME_COUNT = 300;
const frameSource = (index: number) => `/exploded_view/ezgif-frame-${String(index + 1).padStart(3, '0')}.jpg`;

const chapters = [
  { at: 0, kicker: '01 / Arrival', title: 'Designed to be\nexperienced.', detail: 'A complete residence, composed for stillness.' },
  { at: 0.17, kicker: '02 / Volume', title: 'Every volume\nhas a purpose.', detail: 'An architecture that makes space for living.' },
  { at: 0.38, kicker: '03 / Proportion', title: 'Form, proportion\nand light.', detail: 'Carefully considered, from the ground up.' },
  { at: 0.62, kicker: '04 / Material', title: 'Material, reduced\nto its essentials.', detail: 'Terraces, screens and spaces in considered balance.' },
  { at: 0.78, kicker: '05 / Precision', title: 'Precision in\nevery connection.', detail: 'Every element returns to its intended place.' },
  { at: 0.93, kicker: '06 / Address', title: 'Your next\naddress.', detail: 'Private residences, now available in Ikoyi.' },
];

export function CinematicSequence({ onEnquire }: { onEnquire: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const context = gsap.context(() => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const draw = (frame = 0) => {
        const image = imagesRef.current[frame];
        const ctx = canvas.getContext('2d');
        if (!ctx || !image?.complete || !image.naturalWidth) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = window.innerWidth;
        const height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#e7e1d7';
        ctx.fillRect(0, 0, width, height);
        const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const imageWidth = image.naturalWidth * scale;
        const imageHeight = image.naturalHeight * scale;
        ctx.drawImage(image, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight);
      };

      const total = isReduced ? 1 : FRAME_COUNT;
      imagesRef.current = Array.from({ length: total }, (_, index) => {
        const image = new Image();
        const sourceIndex = isReduced ? 138 : index;
        image.src = frameSource(sourceIndex);
        image.onload = () => { if (sourceIndex === 0 || isReduced) draw(isReduced ? 0 : sourceIndex); };
        return image;
      });

      if (isReduced) {
        window.addEventListener('resize', () => draw(0));
        return;
      }

      const sequence = { frame: 0 };
      gsap.to(sequence, {
        frame: FRAME_COUNT - 1,
        ease: 'none',
        snap: { frame: 1 },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=450%',
          scrub: 0.15,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            draw(Math.round(sequence.frame));
            const nextChapter = chapters.reduce((current, item, index) => self.progress >= item.at ? index : current, 0);
            setChapter((current) => current === nextChapter ? current : nextChapter);
          },
        },
      });
      ScrollTrigger.addEventListener('refreshInit', () => draw(Math.round(sequence.frame)));
      window.addEventListener('resize', () => draw(Math.round(sequence.frame)));
      return () => window.removeEventListener('resize', () => draw(Math.round(sequence.frame)));
    }, section);

    return () => context.revert();
  }, []);

  const current = chapters[chapter];
  return (
    <section id="architecture" className="sequence-section" ref={sectionRef} aria-label="Aurelia architectural story">
      <canvas ref={canvasRef} aria-label="Scroll-driven architectural image sequence" />
      <div className="sequence-shade" />
      <div className="sequence-counter"><span>{String(chapter + 1).padStart(2, '0')}</span><i /> <span>06</span></div>
      <div className="sequence-copy" key={current.kicker}>
        <p className="eyebrow">{current.kicker}</p>
        <h2>{current.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h2>
        <p>{current.detail}</p>
        {chapter === chapters.length - 1 && <button type="button" className="button button-light sequence-button" onClick={onEnquire}>Book a private viewing <span>↗</span></button>}
      </div>
      <p className="sequence-instruction">SCROLL TO EXPLORE <span>↓</span></p>
    </section>
  );
}
