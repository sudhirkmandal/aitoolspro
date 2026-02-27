import { useState, useEffect } from 'react';

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const LINKS = [
  { id: 'tools',      label: 'Top Tools'  },
  { id: 'reviews',    label: 'Reviews'    },
  { id: 'categories', label: 'Categories' },
  { id: 'compare',    label: 'Compare'    },
];

export default function Nav({ active, bookmarks, onShowSaved }) {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const nav = (id) => { go(id); setOpen(false); };

  return (
    <>
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:300,
        padding:'0 5%', height:64,
        display:'flex', alignItems:'center', justifyContent:'space-between',
        background: scrolled ? 'rgba(5,8,15,.96)' : 'rgba(5,8,15,.7)',
        backdropFilter:'blur(22px)',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition:'background .3s,border-color .3s',
      }}>
        {/* Logo */}
        <button onClick={() => nav('home')}
          style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.3rem',
                   letterSpacing:'-.4px', color:'var(--text)', transition:'opacity .2s' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '.75'}
          onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
          AI<span style={{ color:'var(--accent)' }}>Tools</span>Pro
        </button>

        {/* Desktop */}
        <div className="nav-desk" style={{ display:'flex', gap:'1.8rem', alignItems:'center' }}>
          {LINKS.map(({ id, label }) => (
            <button key={id} onClick={() => nav(id)}
              style={{
                background:'none', padding:0, position:'relative', fontSize:'.86rem',
                color: active === id ? 'var(--text)' : 'var(--muted)',
                fontWeight: active === id ? 600 : 400,
                transition:'color .2s',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
              onMouseLeave={e => e.currentTarget.style.color = active === id ? 'var(--text)' : 'var(--muted)'}>
              {label}
              {active === id && (
                <div style={{ position:'absolute', bottom:-4, left:0, right:0,
                              height:2, background:'var(--accent)', borderRadius:2,
                              animation:'fadeIn .3s ease both' }} />
              )}
            </button>
          ))}

          <button onClick={onShowSaved}
            style={{
              background:'rgba(124,58,237,.11)', border:'1px solid rgba(124,58,237,.28)',
              color:'#c4b5fd', padding:'.4rem .9rem', borderRadius:7,
              fontSize:'.8rem', fontWeight:600,
              display:'flex', alignItems:'center', gap:'.4rem', transition:'all .2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(124,58,237,.2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(124,58,237,.11)'}>
            ★ Saved
            {bookmarks.length > 0 && (
              <span style={{
                background:'var(--accent2)', color:'#fff', borderRadius:'50%',
                width:18, height:18, fontSize:'.66rem',
                display:'flex', alignItems:'center', justifyContent:'center',
                animation:'badgePop .4s ease both',
              }}>{bookmarks.length}</span>
            )}
          </button>

          <button onClick={() => nav('newsletter')} className="btn-glow"
            style={{ background:'var(--accent)', color:'#000', padding:'.45rem 1.15rem',
                     borderRadius:7, fontWeight:700, fontSize:'.84rem',
                     boxShadow:'0 0 18px rgba(0,229,255,.22)' }}>
            Get Deals
          </button>
        </div>

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setOpen(true)}
          style={{ display:'none', flexDirection:'column', gap:5, padding:5 }}>
          {[0,1,2].map(i => (
            <span key={i} style={{ display:'block', width:22, height:2,
                                   background:'var(--text)', borderRadius:2 }} />
          ))}
        </button>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div className="mobile-menu">
          <button onClick={() => setOpen(false)}
            style={{ position:'absolute', top:'1.4rem', right:'1.4rem',
                     background:'rgba(255,255,255,.07)', border:'1px solid var(--border)',
                     color:'var(--text)', borderRadius:9, width:38, height:38,
                     fontSize:'1rem', display:'flex', alignItems:'center', justifyContent:'center' }}>
            ✕
          </button>
          {LINKS.map(({ id, label }) => (
            <button key={id} className="mobile-link" onClick={() => nav(id)}>{label}</button>
          ))}
          <button className="mobile-link" onClick={() => { onShowSaved(); setOpen(false); }}
            style={{ color:'#c4b5fd' }}>★ Saved ({bookmarks.length})</button>
          <button onClick={() => nav('newsletter')} className="btn-glow"
            style={{ background:'var(--accent)', color:'#000', padding:'.7rem 2.2rem',
                     borderRadius:9, fontWeight:700, fontSize:'.95rem',
                     boxShadow:'0 0 28px rgba(0,229,255,.3)' }}>
            Get Deals 🎁
          </button>
        </div>
      )}
    </>
  );
}
