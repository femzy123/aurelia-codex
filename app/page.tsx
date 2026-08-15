'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { ArrowDown, ArrowUpRight, Menu, MoveUpRight, Plus, X } from 'lucide-react';
import { CinematicSequence } from '@/components/CinematicSequence';
import { InquiryModal } from '@/components/InquiryModal';

const image = (name: string) => `/assets/${name}`;

const residences = [
  { number: '01', image: 'house_master.jpg', beds: '4 Bedrooms', baths: '5 Bathrooms', size: '4,850 Sq Ft', price: 'From ₦850M', status: 'Available', sizeClass: 'residence-large' },
  { number: '02', image: 'Right_side_view_of_house_202608151514.jpeg', beds: '5 Bedrooms', baths: '6 Bathrooms', size: '5,200 Sq Ft', price: 'From ₦1.05B', status: 'Available', sizeClass: '' },
  { number: '03', image: 'Front_elevation_of_house_202608151514.jpeg', beds: '4 Bedrooms', baths: '5 Bathrooms', size: '4,700 Sq Ft', price: 'From ₦820M', status: 'Limited', sizeClass: '' },
];

const amenities = ['Private swimming pool', 'Fitness studio', '24/7 security', 'Private parking', 'Landscaped grounds', 'Residents’ lounge', 'Smart home system', 'Generator backup'];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    let frame: number;
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);

  const openEnquiry = () => { setMenuOpen(false); setEnquiryOpen(true); };
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Aurelia home"><strong>Aurelia</strong><span>Private residences</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {['Overview', 'Residences', 'Architecture', 'Amenities', 'Location'].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
          <a href="#availability">Availability</a>
        </nav>
        <button className="header-cta" type="button" onClick={openEnquiry}>Book a viewing <ArrowUpRight size={15} /></button>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
          {['Overview', 'Residences', 'Architecture', 'Amenities', 'Location', 'Availability'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          <button type="button" onClick={openEnquiry}>Book a private viewing <ArrowUpRight size={16} /></button>
        </div>
      </header>

      <section id="top" className="hero">
        <img src={image('house_master.jpg')} alt="Aurelia contemporary private residence" className="hero-image" />
        <div className="hero-veil" />
        <div className="hero-content">
          <p className="eyebrow light">Aurelia residences <span /> Ikoyi, Lagos</p>
          <h1>Architecture<br />shaped by <em>light.</em></h1>
          <p className="hero-summary">Contemporary private residences designed for modern living in the heart of Ikoyi.</p>
          <div className="hero-actions"><button className="button button-light" type="button" onClick={openEnquiry}>Book a private viewing <ArrowUpRight size={17} /></button><a className="text-link light-link" href="#residences">Explore residences <ArrowDown size={16} /></a></div>
        </div>
        <div className="hero-meta"><p>4–5 Bedroom residences</p><p>Private pool</p><p>24/7 Security</p><p>From ₦820M</p></div>
        <a className="scroll-mark" href="#overview"><span>Scroll to discover</span><i /></a>
      </section>

      <section id="overview" className="intro section-shell">
        <div className="intro-label"><p className="eyebrow">01 / The address</p><p>Ikoyi, Lagos<br />Nigeria</p></div>
        <div className="intro-main"><h2>A residence designed around <em>the way you live.</em></h2><p>Aurelia brings together contemporary architecture, generous interiors and carefully considered outdoor spaces in one of Ikoyi’s most desirable residential settings.</p><a className="text-link" href="#architecture">Explore the development <ArrowDown size={16} /></a></div>
      </section>

      <CinematicSequence onEnquire={openEnquiry} />

      <section className="stats-section section-shell"><p className="eyebrow">A considered collection</p><div className="stats-grid">{[['4–5', 'Bedroom residences'], ['4,800+', 'Sq ft'], ['5', 'Bathrooms'], ['1', 'Private pool'], ['24/7', 'Security'], ['Private', 'Parking']].map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>

      <section id="residences" className="residences section-shell">
        <div className="section-heading"><div><p className="eyebrow">02 / Residences</p><h2>A limited collection<br />of <em>distinctive</em> homes.</h2></div><p>Each residence is individually composed around space, daylight and a private relationship with the landscape.</p></div>
        <div className="residence-grid">{residences.map((home) => <article className={`residence ${home.sizeClass}`} key={home.number}><div className="residence-image-wrap"><img src={image(home.image)} alt={`Aurelia Residence ${home.number}`} /><p className="status"><span />{home.status}</p></div><div className="residence-info"><div><p className="eyebrow">Aurelia residence {home.number}</p><div className="residence-specs"><span>{home.beds}</span><span>{home.baths}</span><span>{home.size}</span></div><p className="price">{home.price}</p></div><button className="circle-arrow" type="button" aria-label={`Enquire about Residence ${home.number}`} onClick={openEnquiry}><MoveUpRight size={20} /></button></div></article>)}</div>
        <button className="text-link underlined" type="button" onClick={openEnquiry}>View availability <ArrowUpRight size={16} /></button>
      </section>

      <section className="architecture-editorial"><div className="architecture-image"><img src={image('House_left_side_architectural_view_202608151514.jpeg')} alt="Aurelia's architectural form and landscaped entrance" /></div><div className="architecture-copy"><p className="eyebrow">03 / Architecture</p><h2>Architecture with <em>intention.</em></h2><p>Clean lines soften into warm, tactile surfaces. Large openings draw daylight deep into the plan, while private terraces extend daily life into the open air.</p><div className="architectural-points"><span>01 <b>Open-plan living</b></span><span>02 <b>Natural materials</b></span><span>03 <b>Indoor / outdoor flow</b></span></div></div></section>

      <section id="amenities" className="amenities section-shell"><div className="section-heading"><div><p className="eyebrow">04 / Amenities</p><h2>Everything in its<br /><em>right place.</em></h2></div><p>Private and purposeful, shared spaces have been considered with the same care as your own front door.</p></div><div className="amenity-list">{amenities.map((amenity, index) => <div key={amenity}><span>{String(index + 1).padStart(2, '0')}</span><p>{amenity}</p><Plus size={20} /></div>)}</div></section>

      <section className="interiors"><div className="interior-heading section-shell"><p className="eyebrow">05 / Interiors</p><h2>Spaces made for <em>living.</em></h2><p>Natural stone, warm wood and floor-to-ceiling glazing lend every room a sense of quiet, generous ease.</p></div><div className="interior-grid"><figure className="interior-feature"><img src={image('Living_room_with_infinity_pool_202608151514.jpeg')} alt="Living room overlooking the pool" /><figcaption>Living room <span>01</span></figcaption></figure><figure><img src={image('Minimalist_kitchen_and_dining_area_202608151514.jpeg')} alt="Kitchen and dining space" /><figcaption>Kitchen + dining <span>02</span></figcaption></figure><figure><img src={image('Master_bedroom_interior_design_202608151513.jpeg')} alt="Master bedroom" /><figcaption>Master bedroom <span>03</span></figcaption></figure><figure><img src={image('Master_bathroom_interior_design_202608151514.jpeg')} alt="Master bathroom" /><figcaption>Master bathroom <span>04</span></figcaption></figure></div></section>

      <section id="location" className="location"><div className="location-content"><p className="eyebrow light">06 / Location</p><h2>At the center<br />of <em>everything.</em></h2><p>Set within one of Lagos’ most established residential districts, Aurelia places everyday convenience, culture, dining and business within easy reach.</p><p className="location-address">Ikoyi, Lagos <span>6.4541° N, 3.4315° E</span></p></div><div className="location-map"><div className="map-rings" /><span className="map-marker">A</span><p>Ikoyi</p><span className="map-place place-one">Victoria Island</span><span className="map-place place-two">Lagos Business District</span><span className="map-place place-three">Murtala Muhammed Airport</span></div></section>

      <section className="trust section-shell"><p className="eyebrow">Aurelia development</p><div><h2>Built with <em>intention.</em></h2><p>Creating considered residential spaces for modern urban living. Aurelia is a fictional demonstration property created for this experience.</p></div><div className="trust-stats"><span><b>14</b>Years of experience</span><span><b>08</b>Projects delivered</span><span><b>240+</b>Residents welcomed</span></div></section>

      <section id="availability" className="availability"><div className="availability-image"><img src={image('Architectural_camera_view_of_house_202608151514.jpeg')} alt="Aurelia residence at dusk" /></div><div className="availability-copy"><p className="eyebrow">Limited availability</p><h2>Only five residences <em>remaining.</em></h2><p>Secure one of Aurelia’s limited collection of private residences before availability closes.</p><div className="availability-actions"><button className="button button-dark" type="button" onClick={openEnquiry}>View availability <ArrowUpRight size={17} /></button><button className="text-link" type="button" onClick={openEnquiry}>Book a private viewing <ArrowUpRight size={16} /></button></div></div></section>

      <section className="final-cta"><img src={image('Front_elevation_of_house_202608151514.jpeg')} alt="The front elevation of Aurelia private residence" /><div className="final-overlay" /><div className="final-content"><p className="eyebrow light">Aurelia / Ikoyi</p><h2>Find your place<br />at <em>Aurelia.</em></h2><p>Private residences. Limited availability.</p><button className="button button-light" type="button" onClick={openEnquiry}>Book a private viewing <ArrowUpRight size={17} /></button></div></section>

      <footer><div className="footer-top"><a className="brand" href="#top"><strong>Aurelia</strong><span>Private residences</span></a><div className="footer-contact"><a href="mailto:hello@aureliaresidences.com">hello@aureliaresidences.com</a><a href="tel:+234000000000">+234 XXX XXX XXXX</a></div><button className="text-link light-link" type="button" onClick={openEnquiry}>Request brochure <ArrowUpRight size={16} /></button></div><div className="footer-bottom"><span>© 2026 Aurelia Development</span><span>Fictional demonstration property</span><div><a href="#top">Privacy</a><a href="#top">Terms</a></div></div></footer>
      <InquiryModal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} />
    </main>
  );
}
