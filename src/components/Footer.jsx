import { TOOLS } from '../data/index';
import { toast } from './Toast';

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const COLS = [
  {
    heading: 'Navigate',
    links: [
      { l:'Top Tools',  a:() => go('tools')       },
      { l:'Reviews',    a:() => go('reviews')      },
      { l:'Categories', a:() => go('categories')   },
      { l:'Compare',    a:() => go('compare')      },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { l:'Newsletter',      a:() => go('newsletter')                                     },
      { l:'Affiliate Guide', a:() => toast('Affiliate Guide coming soon!','var(--accent)','📖') },
      { l:'Deals & Coupons', a:() => go('newsletter')                                     },
      { l:'New Tool Drops',  a:() => toast('Subscribe for new drops!','var(--accent2)','🚀')  },
    ],
  },
  {
    heading: 'Company',
    links: [
      { l:'About Us',      a:() => toast('About page coming soon!','var(--accent)','ℹ️')     },
      { l:'Contact',       a:() => toast('📧 hello@aitoolspro.com','var(--accent)','📧')      },
      { l:'Privacy Policy',a:() => toast('Privacy Policy coming soon!','var(--muted)','🔒')  },
      { l:'Terms of Use',  a:() => toast('Terms coming soon!','var(--muted)','📄')            },
    ],
  },
];

const SOCIALS = [
  { icon:'𝕏',  label:'Twitter',  a:() => toast('Follow us on X!','var(--accent)','𝕏')            },
  { icon:'in', label:'LinkedIn', a:() => toast('Connect on LinkedIn!','var(--accent)','💼')        },
  { icon:'▶',  label:'YouTube',  a:() => toast('Watch on YouTube!','var(--red)','▶')               },
  { icon:'📧', label:'Email',    a:() => toast('hello@aitoolspro.com','var(--accent)','📧')         },
];

export default function Footer() {
  const topTools = TOOLS.slice(0, 4);

  return (
    <footer style={{ width:'100%', background:'var(--surface)', position:'relative', overflow:'hidden' }}>

      {/* Rainbow border */}
      <div style={{ height:1, background:'linear-gradient(90deg,transparent,var(--accent),var(--accent2),var(--accent),transparent)', opacity:.55 }} />

      {/* BG orbs */}
      <div style={{ position:'absolute', bottom:'-22%', right:'-8%', width:480, height:480, borderRadius:'50%', background:'radial-gradient(circle,rgba(124,58,237,.055) 0%,transparent 60%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'-12%',   left:'-6%',  width:380, height:380, borderRadius:'50%', background:'radial-gradient(circle,rgba(0,229,255,.038) 0%,transparent 60%)',   pointerEvents:'none' }} />

      <div style={{ padding:'3.8rem 6% 2.2rem', width:'100%' }}>

        {/* Main 4-column grid */}
        <div className="footer-grid" style={{
          display:'grid', gridTemplateColumns:'1.7fr 1fr 1fr 1fr',
          gap:'3rem', marginBottom:'2.8rem',
        }}>

          {/* Brand column */}
          <div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.4rem', letterSpacing:'-.4px', marginBottom:'.9rem', color:'var(--text)' }}>
              AI<span style={{ color:'var(--accent)' }}>Tools</span>Pro
            </div>
            <p style={{ color:'var(--muted)', fontSize:'.74rem', lineHeight:1.78, marginBottom:'1.4rem', maxWidth:250 }}>
              The internet's most trusted source for AI tool reviews, comparisons, and exclusive affiliate deals.
              Helping 48,000+ creators and marketers find the right tools.
            </p>
            <div style={{ display:'flex', gap:'.55rem', flexWrap:'wrap' }}>
              {SOCIALS.map(s => (
                <button key={s.label} onClick={s.a} title={s.label}
                  style={{
                    width:34, height:34, borderRadius:8,
                    background:'rgba(255,255,255,.045)', border:'1px solid var(--border)',
                    color:'var(--muted)', fontSize:'.78rem', fontWeight:700,
                    display:'flex', alignItems:'center', justifyContent:'center', transition:'all .2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(0,229,255,.09)'; e.currentTarget.style.borderColor='rgba(0,229,255,.32)'; e.currentTarget.style.color='var(--accent)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,.045)'; e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--muted)'; }}>
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {COLS.map(col => (
            <div key={col.heading}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.74rem', color:'var(--text)', marginBottom:'1rem', letterSpacing:'.5px', textTransform:'uppercase' }}>
                {col.heading}
              </div>
              <div style={{ display:'flex', flexDirection:'column', gap:'.55rem' }}>
                {col.links.map(({ l, a }) => (
                  <button key={l} onClick={a}
                    style={{
                      background:'none', border:'none', color:'var(--muted)', fontSize:'.74rem',
                      textAlign:'left', padding:0, cursor:'pointer', transition:'color .2s',
                      display:'flex', alignItems:'center', gap:'.38rem',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}>
                    <span style={{ width:3, height:3, borderRadius:'50%', background:'var(--border)', display:'inline-block', flexShrink:0 }} />
                    {l}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Top picks strip */}
        <div style={{ borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', padding:'1.2rem 0', marginBottom:'1.8rem' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'1.2rem', flexWrap:'wrap' }}>
            <div style={{ fontSize:'.64rem', fontWeight:700, color:'var(--muted)', letterSpacing:'1.5px', textTransform:'uppercase', whiteSpace:'nowrap' }}>
              Top Picks
            </div>
            <div style={{ display:'flex', gap:'.7rem', flexWrap:'wrap', flex:1 }}>
              {topTools.map(tool => (
                <a key={tool.id} href={tool.url} target="_blank" rel="noopener noreferrer"
                  onClick={() => toast(`Opening ${tool.name}…`, 'var(--accent)', '🚀')}
                  style={{
                    display:'flex', alignItems:'center', gap:'.4rem',
                    background:'rgba(255,255,255,.028)', border:'1px solid var(--border)',
                    borderRadius:7, padding:'.3rem .68rem', transition:'all .18s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(0,229,255,.065)'; e.currentTarget.style.borderColor='rgba(0,229,255,.22)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,.028)'; e.currentTarget.style.borderColor='var(--border)'; }}>
                  <span style={{ fontSize:'.88rem' }}>{tool.icon}</span>
                  <span style={{ color:'var(--text)', fontSize:'.72rem', fontWeight:500, whiteSpace:'nowrap' }}>{tool.name}</span>
                  <span style={{ color:'var(--accent3)', fontSize:'.65rem' }}>★ {tool.rating}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'.8rem' }}>
          <div style={{ fontSize:'.68rem', color:'var(--muted)', opacity:.68 }}>
            © 2026 AIToolsPro · Built with ❤️ for the AI community
          </div>
          <div style={{ fontSize:'.64rem', color:'var(--muted)', opacity:.5, maxWidth:480, lineHeight:1.6, textAlign:'right' }}>
            ⚠️ Affiliate disclosure: We earn commissions on qualifying purchases at no extra cost to you.
          </div>
        </div>
      </div>
    </footer>
  );
}
