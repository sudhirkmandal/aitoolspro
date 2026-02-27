import { useState } from 'react';
import { SCORE_BARS } from '../data/index';
import LS from '../data/storage';
import useReveal from '../hooks/useReveal';
import { toast } from './Toast';

export default function FeaturedReview() {
  const leftRef  = useReveal('from-left',  100);
  const rightRef = useReveal('from-right', 200);
  const [full, setFull] = useState(() => LS.get('reviewExpanded', false));

  return (
    <section id="reviews" style={{
      width:'100%', padding:'6rem 6%', background:'var(--bg)',
      position:'relative', overflow:'hidden',
    }}>
      {/* BG orb */}
      <div style={{
        position:'absolute', top:'-18%', right:'-8%', width:550, height:550,
        borderRadius:'50%',
        background:'radial-gradient(circle,rgba(124,58,237,.065) 0%,transparent 60%)',
        pointerEvents:'none',
      }} />

      {/* Section intro */}
      <div className="section-label"><span />Editor's Pick</div>
      <div className="sec-title" style={{
        fontFamily:"'Syne',sans-serif", fontSize:'clamp(1.5rem,3vw,2.2rem)',
        fontWeight:800, letterSpacing:'-1px', marginBottom:'.6rem',
      }}>Deep Dive Review</div>
      <div style={{ color:'var(--muted)', lineHeight:1.65, maxWidth:460, marginBottom:'2.5rem', fontSize:'.8rem' }}>
        Our most comprehensive review this month — everything you need to know before you buy.
      </div>

      {/* Two-column grid */}
      <div className="featured-grid" style={{
        display:'grid', gridTemplateColumns:'1.2fr 1fr',
        gap:'2.5rem', alignItems:'start',
      }}>

        {/* ── Left — review copy ── */}
        <div ref={leftRef} style={{
          background:'linear-gradient(145deg,var(--surface2),rgba(10,14,22,.95))',
          border:'1px solid rgba(0,229,255,.14)', borderRadius:22, padding:'2rem',
          boxShadow:'0 35px 70px rgba(0,0,0,.28),0 0 0 1px rgba(255,255,255,.028)',
        }}>
          <span style={{
            display:'inline-block',
            background:'linear-gradient(90deg,var(--accent2),var(--accent))',
            color:'#fff', padding:'.28rem .78rem', borderRadius:6,
            fontSize:'.7rem', fontWeight:700, letterSpacing:1,
            textTransform:'uppercase', marginBottom:'1rem',
          }}>⚡ Editor's Choice 2026</span>

          <div style={{
            fontFamily:"'Syne',sans-serif",
            fontSize:'clamp(1.1rem,2.5vw,1.5rem)', fontWeight:800,
            letterSpacing:'-.4px', lineHeight:1.22, marginBottom:'.9rem',
          }}>
            Jasper AI: The Best<br />AI Writing Tool?
          </div>

          <p style={{ color:'var(--muted)', lineHeight:1.72, marginBottom:'1rem', fontSize:'.8rem' }}>
            After 60 days of testing Jasper AI across real marketing campaigns, blog workflows,
            and social media — here's our comprehensive breakdown of what works, what doesn't,
            and who it's really for.
            {full && (
              <span> Jasper's Brand Voice feature is genuinely impressive, training on your
                existing content to maintain a consistent tone. The SEO mode integrates with
                SurferSEO for on-page optimization guidance.
              </span>
            )}
          </p>

          <button
            onClick={() => {
              const v = !full; setFull(v); LS.set('reviewExpanded', v);
              toast(v ? 'Full review loaded!' : 'Collapsed', 'var(--accent)', '📖');
            }}
            style={{
              background:'transparent', border:'1px solid rgba(0,229,255,.18)',
              color:'var(--accent)', padding:'.35rem .9rem', borderRadius:7,
              fontSize:'.76rem', marginBottom:'1.2rem', transition:'all .2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,229,255,.055)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
            {full ? 'Show Less ▲' : 'Read Full Review ▼'}
          </button>

          {/* Pros / Cons */}
          <div className="pros-cons-grid" style={{
            display:'grid', gridTemplateColumns:'1fr 1fr',
            gap:'1rem', marginBottom:'1.5rem',
          }}>
            <div style={{
              background:'rgba(74,222,128,.045)', border:'1px solid rgba(74,222,128,.12)',
              borderRadius:10, padding:'.85rem',
            }}>
              <div style={{ color:'var(--green)', marginBottom:'.55rem', fontSize:'.76rem', fontWeight:700, letterSpacing:'.5px' }}>✦ PROS</div>
              {['50+ templates','Brand voice training','SEO mode built-in','Team collaboration','API access'].map(p => (
                <div key={p} style={{ color:'var(--muted)', fontSize:'.74rem', marginBottom:'.3rem', display:'flex', alignItems:'center', gap:'.35rem' }}>
                  <span style={{ color:'var(--green)', fontSize:'.6rem' }}>●</span>{p}
                </div>
              ))}
            </div>
            <div style={{
              background:'rgba(248,113,113,.045)', border:'1px solid rgba(248,113,113,.12)',
              borderRadius:10, padding:'.85rem',
            }}>
              <div style={{ color:'var(--red)', marginBottom:'.55rem', fontSize:'.76rem', fontWeight:700, letterSpacing:'.5px' }}>✦ CONS</div>
              {['Pricier than rivals','Learning curve','Needs fact-checking'].map(c => (
                <div key={c} style={{ color:'var(--muted)', fontSize:'.74rem', marginBottom:'.3rem', display:'flex', alignItems:'center', gap:'.35rem' }}>
                  <span style={{ color:'var(--red)', fontSize:'.6rem' }}>●</span>{c}
                </div>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div style={{ display:'flex', gap:'.7rem', flexWrap:'wrap' }}>
            <a href="https://jasper.ai" target="_blank" rel="noopener noreferrer"
              onClick={() => toast('Opening Jasper AI…', 'var(--accent)', '🚀')}
              className="btn-glow"
              style={{ background:'var(--accent)', color:'#000', padding:'.68rem 1.4rem', borderRadius:9, fontWeight:700, fontSize:'.82rem' }}>
              Get 7-Day Trial
            </a>
            <button
              onClick={() => { navigator.clipboard?.writeText(window.location.href); toast('Link copied!', 'var(--accent2)', '📋'); }}
              style={{
                background:'rgba(255,255,255,.04)', color:'var(--text)',
                padding:'.68rem 1.2rem', borderRadius:9, fontWeight:500, fontSize:'.82rem',
                border:'1px solid var(--border)', transition:'all .2s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.07)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,.04)'}>
              Share Review
            </button>
          </div>
        </div>

        {/* ── Right — score card ── */}
        <div ref={rightRef} style={{
          background:'var(--surface)', border:'1px solid var(--border)',
          borderRadius:22, padding:'1.7rem',
          boxShadow:'0 35px 70px rgba(0,0,0,.28)',
        }}>
          {/* Big score */}
          <div style={{
            textAlign:'center', marginBottom:'1.5rem', padding:'1.2rem',
            background:'rgba(0,229,255,.035)', borderRadius:14, border:'1px solid rgba(0,229,255,.09)',
          }}>
            <div style={{
              fontFamily:"'Syne',sans-serif", fontSize:'4rem', fontWeight:800,
              lineHeight:1, animation:'textGlow 3s ease-in-out infinite', color:'var(--accent)',
            }}>9.2</div>
            <div style={{ color:'var(--muted)', fontSize:'.76rem', marginTop:'.3rem', letterSpacing:'.3px' }}>
              Overall Score / 10
            </div>
            <div style={{ display:'flex', justifyContent:'center', gap:'.18rem', marginTop:'.5rem' }}>
              {[1,2,3,4,5].map(i => (
                <span key={i} style={{ color: i <= 4 ? 'var(--accent3)' : 'rgba(255,255,255,.12)', fontSize:'1rem' }}>★</span>
              ))}
            </div>
          </div>

          {/* Score bars */}
          {SCORE_BARS.map(({ label, score, pct }, i) => (
            <div key={label} style={{ marginBottom:'.78rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'.28rem', fontSize:'.76rem' }}>
                <span style={{ color:'var(--muted)' }}>{label}</span>
                <span style={{ color:'var(--accent)', fontWeight:600 }}>{score}/10</span>
              </div>
              <div style={{ height:6, background:'rgba(255,255,255,.055)', borderRadius:999, overflow:'hidden' }}>
                <div style={{
                  height:'100%', width:`${pct}%`,
                  background:'linear-gradient(90deg,var(--accent2),var(--accent))',
                  borderRadius:999,
                  animation:`fadeIn .8s ${0.18+i*.1}s ease both`,
                  boxShadow:'0 0 8px rgba(0,229,255,.28)',
                }} />
              </div>
            </div>
          ))}

          {/* Price + CTA */}
          <div style={{
            marginTop:'1.3rem',
            background:'rgba(0,229,255,.065)', border:'1px solid rgba(0,229,255,.16)',
            borderRadius:10, padding:'.95rem', textAlign:'center',
          }}>
            <div style={{ fontSize:'.72rem', color:'var(--muted)', marginBottom:'.3rem' }}>Starting Price</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:'1.25rem', fontWeight:800, color:'var(--accent)' }}>
              $39<span style={{ fontSize:'.8rem', fontWeight:400, color:'var(--muted)' }}>/month</span>
            </div>
            <a href="https://jasper.ai" target="_blank" rel="noopener noreferrer"
              onClick={() => toast('Opening Jasper AI…', 'var(--accent)', '🚀')}
              className="btn-glow"
              style={{
                display:'block', marginTop:'.85rem',
                background:'linear-gradient(90deg,var(--accent2),var(--accent))',
                color:'#fff', padding:'.6rem', borderRadius:8,
                fontWeight:700, fontSize:'.78rem', textAlign:'center',
              }}>
              Start Free Trial →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
