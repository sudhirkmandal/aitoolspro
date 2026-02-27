import { useRef, useState, useEffect } from 'react';
import useCounter from '../hooks/useCounter';

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/* ── Animated stat counter ─────────────────────── */
function StatCounter({ value, prefix = '', suffix = '' }) {
  const ref      = useRef(null);
  const [go, setGo] = useState(false);
  const numeric  = parseInt(value.replace(/[^0-9]/g, '')) || 0;
  const animated = useCounter(numeric, 1700, go);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setGo(true); obs.disconnect(); }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return <span ref={ref}>{prefix}{go ? animated : 0}{suffix}</span>;
}

/* ── Hero ──────────────────────────────────────── */
export default function Hero() {
  return (
    <section id="home" style={{
      width: '100%',
      height: '100vh',          /* ← exactly one viewport */
      minHeight: 600,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 6%',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* ── Animated background orbs ── */}
      <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none' }}>
        <div style={{
          position:'absolute', width:650, height:650, borderRadius:'50%',
          background:'radial-gradient(circle,rgba(0,229,255,.08) 0%,transparent 65%)',
          top:'-20%', left:'50%', transform:'translateX(-50%)',
          animation:'orb1 12s ease-in-out infinite',
        }} />
        <div style={{
          position:'absolute', width:480, height:480, borderRadius:'50%',
          background:'radial-gradient(circle,rgba(124,58,237,.10) 0%,transparent 65%)',
          bottom:'-12%', right:'-8%',
          animation:'orb2 15s ease-in-out infinite',
        }} />
        <div style={{
          position:'absolute', width:280, height:280, borderRadius:'50%',
          background:'radial-gradient(circle,rgba(245,158,11,.06) 0%,transparent 65%)',
          top:'20%', left:'-5%',
          animation:'orb3 10s ease-in-out infinite',
        }} />
      </div>

      {/* ── Moving grid ── */}
      <div style={{
        position:'absolute', inset:0,
        backgroundImage:'linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.028) 1px,transparent 1px)',
        backgroundSize:'60px 60px',
        animation:'gridMove 8s linear infinite',
        WebkitMaskImage:'radial-gradient(ellipse 80% 80% at 50% 50%,black,transparent)',
      }} />

      {/* ── Scanline ── */}
      <div style={{
        position:'absolute', left:0, right:0, height:180,
        background:'linear-gradient(transparent,rgba(0,229,255,.012),transparent)',
        animation:'scanline 6s linear infinite', pointerEvents:'none',
      }} />

      {/* ── Live badge ── */}
      <div className="hero-badge" style={{
        display:'inline-flex', alignItems:'center', gap:'.45rem',
        background:'rgba(0,229,255,.07)', border:'1px solid rgba(0,229,255,.22)',
        color:'var(--accent)', padding:'.32rem 1rem', borderRadius:999,
        fontSize:'.72rem', fontWeight:700, letterSpacing:'.5px',
        textTransform:'uppercase', marginBottom:'1.4rem', position:'relative',
      }}>
        <span style={{ animation:'pulse 2s infinite', fontSize:'.45rem' }}>●</span>
        Updated February 2026
        <span style={{ background:'rgba(0,229,255,.14)', padding:'.08rem .45rem', borderRadius:4, fontSize:'.68rem', marginLeft:'.25rem' }}>NEW</span>
      </div>

      {/* ── Headline ── */}
      <h1 className="hero-h1 hero-title" style={{
        fontFamily:"'Syne',sans-serif",
        fontSize:'clamp(1.8rem,4.2vw,3.6rem)',
        fontWeight:800, lineHeight:1.1, letterSpacing:'-1px',
        maxWidth:890, marginBottom:'1.12rem', position:'relative',
      }}>
        Find the <span className="shimmer-text">Best AI Tools</span>
        <br />That Actually Work
      </h1>

      {/* ── Subheading ── */}
      <p className="hero-sub" style={{
        color:'var(--muted)', fontSize:'clamp(.8rem,1.4vw,.92rem)',
        maxWidth:460, lineHeight:1.72, marginBottom:'1.8rem', position:'relative',
      }}>
        Expert reviews, honest comparisons, and exclusive deals on the top AI productivity
        tools. Save time, boost income, and stay ahead.
      </p>

      {/* ── CTA buttons ── */}
      <div className="hero-btns hero-actions"
        style={{ display:'flex', gap:'.9rem', flexWrap:'wrap', justifyContent:'center',
                 position:'relative', marginBottom:'3rem' }}>
        <button onClick={() => go('tools')} className="btn-glow"
          style={{ background:'var(--accent)', color:'#000', padding:'.72rem 1.8rem',
                   borderRadius:9, fontWeight:700, fontSize:'.86rem',
                   boxShadow:'0 0 35px rgba(0,229,255,.32)' }}>
          Browse Top Tools →
        </button>
        <button onClick={() => go('compare')}
          style={{ background:'rgba(255,255,255,.04)', color:'var(--text)',
                   padding:'.72rem 1.8rem', borderRadius:9, fontWeight:500,
                   fontSize:'.86rem', border:'1px solid rgba(255,255,255,.09)',
                   transition:'all .2s' }}
          onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,.08)'; e.currentTarget.style.borderColor='rgba(255,255,255,.18)'; }}
          onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,.04)'; e.currentTarget.style.borderColor='rgba(255,255,255,.09)'; }}>
          Compare Plans
        </button>
      </div>

      {/* ── Stats ── */}
      <div className="hero-stats hero-stats-wrap"
        style={{ display:'flex', gap:'2.8rem', flexWrap:'wrap',
                 justifyContent:'center', position:'relative' }}>
        {[
          { val:'120', suf:'+',  pre:'',  label:'Tools Reviewed'    },
          { val:'48',  suf:'K',  pre:'',  label:'Monthly Readers'   },
          { val:'2',   suf:'M',  pre:'$', label:'Saved by Readers'  },
          { val:'97',  suf:'%',  pre:'',  label:'Satisfaction Rate' },
        ].map(({ val, suf, pre, label }, i) => (
          <div key={label} style={{ textAlign:'center', animation:`counterUp .55s ${0.08+i*.1}s ease both` }}>
            <div className="stat-num" style={{
              fontFamily:"'Syne',sans-serif", fontSize:'1.5rem', fontWeight:800,
              color:'var(--accent)', letterSpacing:'-.8px',
              textShadow:'0 0 25px rgba(0,229,255,.38)',
            }}>
              <StatCounter value={val} suffix={suf} prefix={pre} />
            </div>
            <div style={{ fontSize:'.7rem', color:'var(--muted)', marginTop:'.18rem', letterSpacing:'.3px' }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* ── Scroll cue ── */}
      <div className="hero-scroll" style={{
        position:'absolute', bottom:'1.6rem', left:'50%', transform:'translateX(-50%)',
        display:'flex', flexDirection:'column', alignItems:'center', gap:'.35rem',
        animation:'floatY 2.2s ease-in-out infinite',
      }}>
        <div style={{ fontSize:'.6rem', color:'var(--muted)', letterSpacing:'1px', textTransform:'uppercase' }}>Scroll</div>
        <div style={{ width:1, height:24, background:'linear-gradient(var(--accent),transparent)' }} />
      </div>
    </section>
  );
}
