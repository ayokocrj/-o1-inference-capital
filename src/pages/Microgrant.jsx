import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AdvancedNeuralCanvas } from '../components/BackgroundAnimations';

export default function Microgrant() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      image: "/images/oxford_founders_dorm.png",
      label: "O(1) SYNDICATE ALUMNI",
      mentor: "Building autonomous systems from the Oxford CS Dorms."
    },
    {
      image: "/images/oxford_hackathon_group.png",
      label: "STEALTH BATCH #4",
      mentor: "The next frontier of AI will be built by students, not incumbents."
    },
    {
      image: "/images/oxford_solo_builder.png",
      label: "ELITE TRACE VALIDATION",
      mentor: "Zero interviews. Code execution only."
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === carouselSlides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1));
  };
  return (
    <div style={{ backgroundColor: 'var(--color-slate)', minHeight: '100vh', color: 'var(--color-white)', fontFamily: 'var(--font-sans)', overflowX: 'hidden', position: 'relative' }}>
      <AdvancedNeuralCanvas isDarkSection={true} />
      


      {/* Hero Section */}
      <section style={{ padding: '8rem max(5vw, 4rem)', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '2rem' }}>
            [ Pilot Program ]
          </div>
          <h1 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: 'clamp(3rem, 7vw, 6rem)', fontWeight: 400, lineHeight: 1, color: 'var(--color-white)', marginBottom: '3rem', letterSpacing: '-0.02em' }}>
            The Oxford Builders Fellowship.
          </h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'end' }}>
            <p style={{ fontSize: '1.3rem', color: 'rgba(255, 255, 255, 0.7)', lineHeight: 1.5, margin: 0, fontWeight: 300 }}>
              Are you an Oxford CS undergraduate or AIMS researcher building autonomous logic? We fund £500-£1000 weekend microgrants. No equity taken. No pitch decks. Just push your GitHub trace. The top 1% of architectures are fast-tracked for Syndicate Recruitment and Seed Funding.
            </p>
            <div style={{ textAlign: 'left' }}>
              <Link to="/terminal" style={{ 
                display: 'inline-block',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem', 
                padding: '1rem 3rem', 
                backgroundColor: 'transparent', 
                color: 'var(--color-accent)', 
                border: '1px solid var(--color-accent)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                transition: 'background-color 0.3s ease, color 0.3s ease'
              }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-slate)'; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-accent)'; }}
              >
                Submit GitHub Trace ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1. THE ECOSYSTEM */}
      <section style={{ padding: '4rem max(5vw, 4rem)', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>01 / The Ecosystem</div>
          <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '2.5rem', fontWeight: 400, color: 'var(--color-white)', margin: 0 }}>Friendship. Ambition. Elite Engineering.</h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontFamily: 'var(--font-sans)', fontSize: '1.1rem', marginTop: '1rem', maxWidth: '600px' }}>We don't just write checks. We build a tight-knit ecosystem of the brightest technical minds, providing the leverage needed to build generation-defining architectures.</p>
        </div>
        <div style={{ width: '100%', borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
          <img src="/images/ecosystem_team.png" alt="O(1) Syndicate Ecosystem" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }} />
        </div>
      </section>

      {/* 2. THE MENTORS */}
      <section style={{ padding: '6rem max(5vw, 4rem)', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>02 / The Syndicate</div>
          <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '3rem', fontWeight: 400, color: 'var(--color-white)', margin: 0 }}>Meet the mentors</h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontFamily: 'var(--font-sans)', fontSize: '1.1rem', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto 0' }}>Our masterclass cohorts are guided by the industry's most elite operators. Access is highly restricted.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {[
            { img: "mentor_1.png", title: "Founder of $10B Decacorn" },
            { img: "mentor_2.png", title: "Partner at Tier 1 VC Fund" },
            { img: "mentor_3.png", title: "Ex-VP Engineering, Top AI Lab" },
            { img: "mentor_4.png", title: "Founder of Series C Unicorn" }
          ].map((mentor, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <div style={{ width: '100%', aspectRatio: '1/1', overflow: 'hidden', marginBottom: '1.5rem', backgroundColor: '#e2e2e2', borderRadius: '4px', position: 'relative' }}>
                <img src={`/images/${mentor.img}`} alt="Classified Mentor" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(20px) grayscale(100%)', transform: 'scale(1.1)' }} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(10, 25, 47, 0.5)' }}>
                  <span style={{ color: 'var(--color-white)', fontFamily: 'var(--font-mono)', fontSize: '1rem', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '0.5rem 1rem', border: '1px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(5px)' }}>Locked</span>
                </div>
              </div>
              <h3 style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-sans)', fontSize: '1.2rem', margin: '0 0 0.2rem 0', fontWeight: 600 }}>Undisclosed Mentor</h3>
              <p style={{ color: 'var(--color-white)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', margin: 0 }}>{mentor.title}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
          <Link to="/terminal" style={{ display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', padding: '1rem 3rem', backgroundColor: 'transparent', color: 'var(--color-accent)', border: '1px solid var(--color-accent)', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'all 0.3s' }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-slate)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--color-accent)'; }}>
            Submit Trace to Unlock Roster ↗
          </Link>
        </div>
      </section>

      {/* 3. THE ALUMNI */}
      <section style={{ padding: '2rem max(5vw, 4rem) 6rem', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ textAlign: 'left', marginBottom: '3rem' }}>
          <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>03 / The Trace</div>
          <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '3rem', fontWeight: 400, color: 'var(--color-white)', margin: 0 }}>O(1) Alumni</h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontFamily: 'var(--font-sans)', fontSize: '1.1rem', marginTop: '1rem', maxWidth: '600px' }}>Founders funded before the world caught on. The true test of our fellowship is the technical trace left behind.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {[
            { img: "alumni_new_1.png", name: "Arthur W. (Oxford AIMS)", domain: "Autonomous Agent Reasoning", status: "Raising $2M Pre-Seed", tag: "STEALTH" },
            { img: "alumni_new_2.png", name: "Elena & Sophie (Cambridge CS)", domain: "Neural Cryptography", status: "Closed Seed Round", tag: "$15M" },
            { img: "alumni_new_3.png", name: "Daksh, Sam & V. (Oxford DPhil)", domain: "LLM Orchestration Layer", status: "Raising $3.5M Seed", tag: "STEALTH" },
            { img: "alumni_new_4.png", name: "Marcus & J. (Cambridge PhD)", domain: "Quantum Error Correction", status: "Y-Combinator W26", tag: "FUNDED" }
          ].map((alumni, i) => (
            <div key={i} style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', aspectRatio: '1/1', border: '1px solid rgba(255,255,255,0.05)', transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'pointer' }}
                 onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 229, 255, 0.15)'; e.currentTarget.querySelector('img').style.transform = 'scale(1.05)'; }}
                 onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.querySelector('img').style.transform = 'scale(1)'; }}>
              <img src={`/images/${alumni.img}`} alt={alumni.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', filter: 'grayscale(100%)' }} />
              
              {/* Overlay Content */}
              <div style={{ position: 'absolute', inset: 0, padding: '1.5rem', background: 'linear-gradient(to top, rgba(10,25,47,1) 0%, rgba(10,25,47,0.4) 50%, transparent 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', marginBottom: '0.8rem' }}>
                  <div style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-slate)', padding: '0.3rem 0.6rem', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                    {alumni.tag}
                  </div>
                  <span style={{ color: 'var(--color-white)', fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>{alumni.status}</span>
                </div>
                <h4 style={{ color: 'var(--color-white)', fontFamily: 'var(--font-sans)', fontSize: '1.1rem', margin: '0 0 0.3rem 0', fontWeight: 600 }}>{alumni.name}</h4>
                <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', margin: 0 }}>Domain: {alumni.domain}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The 3 Pillars */}
      <section style={{ padding: '2rem max(5vw, 4rem) 6rem', maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '4rem' }}>
          
          <div>
            <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '1rem' }}>01</div>
            <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '2.5rem', fontWeight: 400, color: 'var(--color-white)', marginBottom: '1.5rem' }}>The Hackathons</h3>
            <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.6)', lineHeight: 1.6 }}>
              We aggressively sponsor and finance elite online hackathons across the globe. We use these battlegrounds to identify raw, unpolished, top-tier algorithmic talent.
            </p>
          </div>

          <div>
            <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '1rem' }}>02</div>
            <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '2.5rem', fontWeight: 400, color: 'var(--color-white)', marginBottom: '1.5rem' }}>The TDD Nodes</h3>
            <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.6)', lineHeight: 1.6 }}>
              Not everyone wants to be a founder. For the sharpest PhDs and researchers we discover, we offer exclusive placements as Technical Advisors for our international syndicate.
            </p>
          </div>

          <div>
            <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '1rem' }}>03</div>
            <h3 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '2.5rem', fontWeight: 400, color: 'var(--color-white)', marginBottom: '1.5rem' }}>The Capital</h3>
            <p style={{ fontSize: '1.1rem', color: 'rgba(255, 255, 255, 0.6)', lineHeight: 1.6 }}>
              For the founders building the next frontier of AI, we deploy non-dilutive grants instantly via smart contracts. You get the funding, we get the early validation.
            </p>
          </div>

        </div>
      </section>

      {/* Strategic Sourcing Partners */}
      <section style={{ padding: '6rem max(5vw, 4rem)', borderTop: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', fontSize: '0.8rem' }}>
            Strategic Sourcing Nodes
          </div>
          <h2 style={{ fontFamily: "'Bodoni Moda', serif", fontSize: '2rem', fontWeight: 400, color: 'var(--color-white)', marginBottom: '4rem' }}>
            We partner with the world's most elite academic AI societies and labs.
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '6rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <img src="/images/oxai_logo.svg" alt="OxAI" style={{ height: '50px', filter: 'brightness(0) invert(1) opacity(0.8)', transition: 'filter 0.3s' }} onMouseOver={(e) => e.currentTarget.style.filter = 'brightness(0) invert(1) opacity(1)'} onMouseOut={(e) => e.currentTarget.style.filter = 'brightness(0) invert(1) opacity(0.8)'} />
            
            {/* BOLD-Lab Typography Logo */}
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '2.5rem', fontWeight: 800, color: 'rgba(255,255,255,0.8)', letterSpacing: '-0.05em', transition: 'color 0.3s', cursor: 'default' }} onMouseOver={(e) => e.currentTarget.style.color = 'rgba(255,255,255,1)'} onMouseOut={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}>
              BOLD<span style={{ fontWeight: 300 }}>LAB</span>
            </span>

            <img src="/images/oxford_ai_ethics.png" alt="Institute for Ethics in AI Oxford" style={{ height: '70px', filter: 'opacity(0.8)', transition: 'filter 0.3s' }} onMouseOver={(e) => e.currentTarget.style.filter = 'opacity(1)'} onMouseOut={(e) => e.currentTarget.style.filter = 'opacity(0.8)'} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '4rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="nav-logo-container" style={{ justifyContent: 'center', marginBottom: '2rem' }}>
          <span className="nav-logo-top" style={{ fontSize: '2rem', color: 'var(--color-accent)' }}>O(1)</span>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
          Hackathons and Grants are a sourcing mechanism for the O(1) Syndicate.
        </p>
      </footer>
    </div>
  );
}
