import useReveal from '../hooks/useReveal';
import { toast } from './Toast';

export default function ToolCard({ tool, delay, bookmarks, onBookmark, onOpen }) {
  const ref   = useReveal('', delay);
  const saved = bookmarks.includes(tool.id);

  return (
    <div ref={ref}>
      <div
        className="tool-card-wrap"
        style={{
          height:'100%', background:'var(--surface2)',
          border:'1px solid var(--border)', borderRadius:16,
          padding:'1.35rem', display:'flex', flexDirection:'column',
          position:'relative', overflow:'hidden', cursor:'pointer',
        }}
        onClick={() => onOpen(tool)}
      >
        {/* glow overlay */}
        <div style={{
          position:'absolute', inset:0,
          background:'radial-gradient(circle at 50% 0%,rgba(0,229,255,.033),transparent 55%)',
          pointerEvents:'none', borderRadius:16,
        }} />

        {/* Header row */}
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'1rem' }}>
          <div style={{
            width:46, height:46, borderRadius:13,
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'1.35rem', background:tool.iconBg,
            border:'1px solid rgba(255,255,255,.07)', flexShrink:0,
            animation:'floatY 4s ease-in-out infinite',
          }}>
            {tool.icon}
          </div>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'.3rem' }}>
            {tool.badge && (
              <span style={{
                background:'rgba(239,68,68,.11)', color:'var(--red)',
                border:'1px solid rgba(239,68,68,.22)',
                padding:'.18rem .55rem', borderRadius:5, fontSize:'.68rem', fontWeight:700,
                animation:'badgePop .5s ease both',
              }}>{tool.badge}</span>
            )}
            <span style={{ color:'var(--accent3)', fontWeight:600, fontSize:'.8rem' }}>★ {tool.rating}</span>
          </div>
        </div>

        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.92rem', marginBottom:'.3rem' }}>
          {tool.name}
        </div>
        <div style={{ color:'var(--muted)', fontSize:'.78rem', lineHeight:1.62, marginBottom:'.85rem', flex:1 }}>
          {tool.desc}
        </div>

        {/* Tags */}
        <div style={{ display:'flex', gap:'.32rem', flexWrap:'wrap', marginBottom:'.9rem' }}>
          {tool.tags.map(t => (
            <span key={t} style={{
              padding:'.16rem .52rem',
              background:'rgba(255,255,255,.04)', border:'1px solid rgba(255,255,255,.055)',
              borderRadius:4, fontSize:'.7rem', color:'var(--muted)',
            }}>{t}</span>
          ))}
        </div>

        {/* Footer */}
        <div style={{
          borderTop:'1px solid var(--border)', paddingTop:'.85rem',
          display:'flex', alignItems:'center', justifyContent:'space-between',
          gap:'.45rem', flexWrap:'wrap',
        }}>
          <span style={{
            background:'rgba(0,229,255,.07)', color:'var(--accent)',
            border:'1px solid rgba(0,229,255,.16)',
            padding:'.18rem .62rem', borderRadius:5, fontSize:'.7rem', fontWeight:600,
          }}>
            {tool.commission}
          </span>

          <div style={{ display:'flex', gap:'.35rem' }} onClick={e => e.stopPropagation()}>
            <button
              onClick={() => { onBookmark(tool.id); toast(saved ? 'Removed' : `Saved ${tool.name}!`, 'var(--accent2)', '★'); }}
              style={{
                width:32, height:32, borderRadius:7,
                border:'1px solid var(--border)',
                background: saved ? 'rgba(124,58,237,.18)' : 'transparent',
                color: saved ? 'var(--accent2)' : 'var(--muted)',
                fontSize:'.88rem', transition:'all .2s',
              }}
            >{saved ? '★' : '☆'}</button>

            <button
              onClick={() => onOpen(tool)}
              className="btn-glow"
              style={{
                background:'var(--accent)', color:'#000',
                padding:'.4rem .9rem', borderRadius:7,
                fontSize:'.78rem', fontWeight:700,
              }}
            >Try Free →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
