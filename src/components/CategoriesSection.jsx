import { useState } from 'react';
import { CATEGORIES } from '../data/index';
import LS from '../data/storage';
import useReveal from '../hooks/useReveal';
import { toast } from './Toast';

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

/* ── Large featured card (horizontal) ── */
function FeaturedCatCard({ cat, onClick }) {
  const [hov, setHov] = useState(false);
  const ref = useReveal('', 0);

  return (
    <div ref={ref}>
      <button
        onClick={onClick}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        className="cat-card"
        style={{
          width:'100%', textAlign:'left',
          background: hov ? `${cat.color}0d` : 'var(--surface2)',
          border: `1px solid ${hov ? cat.color + '55' : 'var(--border)'}`,
          borderRadius:16, padding:'1.6rem',
          display:'flex', alignItems:'center', gap:'1.2rem',
        }}
      >
        <div style={{
          width:56, height:56, borderRadius:15, flexShrink:0,
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.8rem',
          background: `${cat.color}18`, border: `1px solid ${cat.color}33`,
          transition:'transform .3s',
          transform: hov ? 'scale(1.12) rotate(-6deg)' : 'none',
        }}>{cat.icon}</div>

        <div style={{ flex:1, minWidth:0 }}>
          <div style={{
            fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1rem', lineHeight:1.2,
            color: hov ? cat.color : 'var(--text)', transition:'color .2s', marginBottom:'.25rem',
          }}>{cat.name}</div>
          <div style={{ color:'var(--muted)', fontSize:'.75rem', marginBottom:'.5rem' }}>{cat.desc}</div>
          <div style={{ display:'flex', alignItems:'center', gap:'.6rem' }}>
            <span style={{
              background:`${cat.color}18`, color:cat.color,
              border:`1px solid ${cat.color}33`,
              padding:'.15rem .55rem', borderRadius:5, fontSize:'.68rem', fontWeight:700,
            }}>{cat.count} tools</span>
            <span style={{ color: hov ? cat.color : 'var(--muted)', fontSize:'.72rem', transition:'color .2s' }}>
              Browse all →
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

/* ── Small compact card (vertical) ── */
function SmallCatCard({ cat, onClick, delay }) {
  const [hov, setHov] = useState(false);
  const ref = useReveal('', delay);

  return (
    <div ref={ref}>
      <button
        onClick={onClick}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        className="cat-card"
        style={{
          width:'100%', textAlign:'center',
          background: hov ? `${cat.color}0d` : 'var(--surface2)',
          border: `1px solid ${hov ? cat.color + '44' : 'var(--border)'}`,
          borderRadius:14, padding:'1.2rem .9rem',
          display:'flex', flexDirection:'column', alignItems:'center',
        }}
      >
        <div style={{
          width:44, height:44, borderRadius:12, marginBottom:'.65rem',
          display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.4rem',
          background:`${cat.color}14`, border:`1px solid ${cat.color}28`,
          transition:'transform .3s',
          transform: hov ? 'scale(1.15) rotate(-8deg)' : 'none',
        }}>{cat.icon}</div>
        <div style={{
          fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.8rem', lineHeight:1.2,
          color: hov ? cat.color : 'var(--text)', transition:'color .2s', marginBottom:'.22rem',
        }}>{cat.name}</div>
        <div style={{ color:'var(--muted)', fontSize:'.68rem', marginBottom:'.45rem' }}>{cat.desc}</div>
        <div style={{
          background:`${cat.color}14`, color:cat.color,
          border:`1px solid ${cat.color}28`,
          padding:'.1rem .45rem', borderRadius:4, fontSize:'.65rem', fontWeight:700,
        }}>{cat.count} tools</div>
      </button>
    </div>
  );
}

/* ── Section ── */
export default function CategoriesSection({ setActiveFilter }) {
  const titleRef = useReveal('from-left');
  const featured = CATEGORIES.slice(0, 2);
  const rest     = CATEGORIES.slice(2);

  const handleClick = (filter, name) => {
    setActiveFilter(filter);
    LS.set('activeFilter', filter);
    go('tools');
    toast(`Showing ${name}!`, 'var(--accent)', '🔍');
  };

  return (
    <section id="categories" style={{
      width:'100%', padding:'6rem 6%', background:'var(--surface)',
      position:'relative', overflow:'hidden',
    }}>
      {/* BG orbs */}
      <div style={{ position:'absolute', bottom:'-18%', left:'-6%', width:460, height:460, borderRadius:'50%', background:'radial-gradient(circle,rgba(0,229,255,.045) 0%,transparent 60%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'-12%',  right:'5%',  width:320, height:320, borderRadius:'50%', background:'radial-gradient(circle,rgba(124,58,237,.055) 0%,transparent 60%)', pointerEvents:'none' }} />

      {/* Header */}
      <div ref={titleRef} style={{ marginBottom:'2.8rem' }}>
        <div className="section-label"><span />Explore</div>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
          <div>
            <div className="sec-title" style={{
              fontFamily:"'Syne',sans-serif", fontSize:'clamp(1.5rem,3vw,2.2rem)',
              fontWeight:800, letterSpacing:'-1px', lineHeight:1.08, marginBottom:'.5rem',
            }}>
              Browse by <span style={{ color:'var(--accent)' }}>Category</span>
            </div>
            <div style={{ color:'var(--muted)', fontSize:'.8rem', lineHeight:1.6 }}>
              Click any category to instantly filter the tool list.
            </div>
          </div>
          <div style={{
            display:'flex', alignItems:'center', gap:'.5rem',
            background:'rgba(0,229,255,.06)', border:'1px solid rgba(0,229,255,.16)',
            borderRadius:8, padding:'.4rem .85rem',
          }}>
            <span style={{ color:'var(--accent)', fontSize:'.7rem', fontWeight:700 }}>120+</span>
            <span style={{ color:'var(--muted)', fontSize:'.7rem' }}>tools across 8 categories</span>
          </div>
        </div>
      </div>

      {/* Featured row */}
      <div className="cat-featured-row"
        style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1.2rem', marginBottom:'1.2rem' }}>
        {featured.map(cat => (
          <FeaturedCatCard key={cat.name} cat={cat} onClick={() => handleClick(cat.filter, cat.name)} />
        ))}
      </div>

      {/* Small grid */}
      <div className="cat-mega-grid"
        style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:'1rem' }}>
        {rest.map((cat, i) => (
          <SmallCatCard key={cat.name} cat={cat} delay={i * 55 + 180}
            onClick={() => handleClick(cat.filter, cat.name)} />
        ))}
      </div>

      {/* Bottom CTA bar */}
      <div style={{
        marginTop:'2.5rem',
        background:'linear-gradient(135deg,rgba(0,229,255,.06),rgba(124,58,237,.06))',
        border:'1px solid rgba(255,255,255,.07)', borderRadius:14,
        padding:'1.2rem 1.8rem',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        flexWrap:'wrap', gap:'1rem',
      }}>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.9rem', marginBottom:'.22rem' }}>
            Can't find what you're looking for?
          </div>
          <div style={{ color:'var(--muted)', fontSize:'.76rem' }}>
            We review new AI tools every week. Subscribe to get notified.
          </div>
        </div>
        <button onClick={() => go('newsletter')} className="btn-glow"
          style={{
            background:'var(--accent)', color:'#000', padding:'.6rem 1.4rem',
            borderRadius:8, fontWeight:700, fontSize:'.8rem', whiteSpace:'nowrap',
          }}>
          Get Weekly Updates →
        </button>
      </div>
    </section>
  );
}
