import { COMPARISON } from '../data/index';
import useReveal from '../hooks/useReveal';
import { toast } from './Toast';

const RANK_COLOR = {
  1: { bg:'#f59e0b', c:'#000' },
  2: { bg:'#94a3b8', c:'#000' },
  3: { bg:'#b45309', c:'#fff' },
};

export default function CompareSection({ bookmarks, onBookmark }) {
  const titleRef = useReveal('from-left');
  const tableRef = useReveal('', 140);

  return (
    <section id="compare" style={{
      width:'100%', padding:'6rem 6%', background:'var(--bg)',
      position:'relative', overflow:'hidden',
    }}>
      <div style={{
        position:'absolute', top:'-18%', left:'-8%', width:550, height:550,
        borderRadius:'50%',
        background:'radial-gradient(circle,rgba(124,58,237,.055) 0%,transparent 60%)',
        pointerEvents:'none',
      }} />

      <div ref={titleRef} style={{ marginBottom:'2.8rem' }}>
        <div className="section-label"><span />Side-by-Side</div>
        <div className="sec-title" style={{
          fontFamily:"'Syne',sans-serif", fontSize:'clamp(1.5rem,3vw,2.2rem)',
          fontWeight:800, letterSpacing:'-1px', marginBottom:'.6rem',
        }}>Top AI Tools Compared</div>
        <div style={{ color:'var(--muted)', fontSize:'.8rem', lineHeight:1.65 }}>
          Compare features, pricing, and our ratings at a glance.
        </div>
      </div>

      <div ref={tableRef} style={{
        overflowX:'auto', width:'100%', borderRadius:18,
        border:'1px solid var(--border)', background:'var(--surface)',
      }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'.84rem', minWidth:500 }}>
          <thead>
            <tr style={{ background:'rgba(255,255,255,.02)' }}>
              {['#','Tool','Rating','Best For','Price','Free Trial',''].map((h, i) => (
                <th key={i}
                  className={i===3?'cmp-th3':i===4?'cmp-th4':''}
                  style={{
                    textAlign:'left', padding:'.9rem 1.1rem',
                    color:'var(--muted)', fontSize:'.7rem', letterSpacing:'1.5px',
                    textTransform:'uppercase', borderBottom:'1px solid var(--border)',
                    whiteSpace:'nowrap',
                  }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map((row, ri) => {
              const rc    = RANK_COLOR[row.rank] || { bg:'var(--surface2)', c:'var(--muted)' };
              const saved = bookmarks.includes(row.id);
              return (
                <tr key={row.id}
                  style={{ borderBottom: ri < COMPARISON.length-1 ? '1px solid var(--border)' : 'none', transition:'background .18s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,.022)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>

                  <td style={{ padding:'.85rem 1.1rem' }}>
                    <div style={{
                      width:28, height:28, borderRadius:'50%', display:'flex',
                      alignItems:'center', justifyContent:'center',
                      background:rc.bg, color:rc.c,
                      fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'.75rem',
                      boxShadow:`0 3px 10px ${rc.bg}50`,
                    }}>{row.rank}</div>
                  </td>

                  <td style={{ padding:'.85rem 1.1rem' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:'.7rem' }}>
                      <span style={{ fontSize:'1.25rem' }}>{row.icon}</span>
                      <div>
                        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.86rem' }}>{row.name}</div>
                        <div style={{ fontSize:'.7rem', color:'var(--muted)' }}>{row.sub}</div>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding:'.85rem 1.1rem' }}>
                    <span style={{ color:'var(--accent3)', fontSize:'.85rem' }}>{'★'.repeat(row.stars)}</span>
                    <span style={{ color:'var(--muted)', fontSize:'.76rem', marginLeft:'.3rem' }}>{row.rating}</span>
                  </td>

                  <td className="cmp-td3" style={{ padding:'.85rem 1.1rem', color:'var(--muted)', fontSize:'.8rem' }}>{row.bestFor}</td>
                  <td className="cmp-td4" style={{ padding:'.85rem 1.1rem', color:'var(--accent)', fontWeight:600, fontSize:'.82rem' }}>{row.price}</td>

                  <td style={{ padding:'.85rem 1.1rem', color:'var(--green)', fontSize:'.8rem' }}>✓ {row.trial}</td>

                  <td style={{ padding:'.85rem 1.1rem' }}>
                    <div style={{ display:'flex', gap:'.35rem' }}>
                      <button
                        onClick={() => { onBookmark(row.id); toast(saved?'Removed':`Saved ${row.name}!`, 'var(--accent2)', '★'); }}
                        style={{
                          background: saved?'rgba(124,58,237,.18)':'transparent',
                          border:'1px solid var(--border)',
                          color: saved?'var(--accent2)':'var(--muted)',
                          borderRadius:6, width:31, height:31, fontSize:'.85rem', transition:'all .2s',
                        }}>{saved?'★':'☆'}</button>
                      <a href={row.url} target="_blank" rel="noopener noreferrer"
                        onClick={() => toast(`Opening ${row.name}…`, 'var(--accent)', '🚀')}
                        className="btn-glow"
                        style={{
                          background:'var(--accent)', color:'#000',
                          padding:'.42rem .88rem', borderRadius:6,
                          fontSize:'.78rem', fontWeight:700, whiteSpace:'nowrap',
                        }}>Try Now</a>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
