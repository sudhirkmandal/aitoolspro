import { useEffect } from 'react';
import { toast } from './Toast';

export default function ToolModal({ tool, onClose, bookmarks, onBookmark }) {
  const saved = bookmarks.includes(tool.id);

  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Tool header */}
        <div style={{ display:'flex', alignItems:'center', gap:'.9rem', marginBottom:'1.2rem' }}>
          <div style={{
            width:52, height:52, borderRadius:14, fontSize:'1.7rem',
            display:'flex', alignItems:'center', justifyContent:'center',
            background:tool.iconBg, border:'1px solid var(--border)', flexShrink:0,
            animation:'floatY 3s ease-in-out infinite',
          }}>{tool.icon}</div>
          <div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.15rem', lineHeight:1.15 }}>
              {tool.name}
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:'.5rem', marginTop:'.25rem' }}>
              <span style={{ color:'var(--accent3)', fontSize:'.8rem' }}>★ {tool.rating}</span>
              <span style={{ color:'var(--muted)', fontSize:'.75rem' }}>·</span>
              <span style={{ color:'var(--accent)', fontSize:'.8rem', fontWeight:600 }}>{tool.price}</span>
              <span style={{ color:'var(--muted)', fontSize:'.75rem' }}>·</span>
              <span style={{ color:'var(--green)', fontSize:'.78rem' }}>Free: {tool.trial}</span>
            </div>
          </div>
        </div>

        <p style={{ color:'var(--muted)', lineHeight:1.72, marginBottom:'1.1rem', fontSize:'.83rem' }}>
          {tool.desc}
        </p>

        {/* Tags */}
        <div style={{ display:'flex', gap:'.35rem', flexWrap:'wrap', marginBottom:'1.1rem' }}>
          {tool.tags.map(t => (
            <span key={t} style={{
              padding:'.18rem .6rem', background:'rgba(255,255,255,.05)',
              border:'1px solid var(--border)', borderRadius:5,
              fontSize:'.72rem', color:'var(--muted)',
            }}>{t}</span>
          ))}
        </div>

        {/* Details grid */}
        <div style={{
          background:'rgba(0,229,255,.05)', border:'1px solid rgba(0,229,255,.12)',
          borderRadius:12, padding:'1rem', marginBottom:'1.1rem',
        }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'.7rem .5rem', fontSize:'.82rem' }}>
            {[
              ['💰 Commission', tool.commission, 'var(--accent)'],
              ['🎁 Free Trial',  tool.trial,      'var(--green)'],
              ['📂 Category',    tool.category,   'var(--text)'],
              ['💵 Price',       tool.price,      'var(--accent)'],
            ].map(([l, v, c]) => (
              <div key={l}>
                <span style={{ color:'var(--muted)', display:'block', fontSize:'.7rem', marginBottom:'.1rem' }}>{l}</span>
                <span style={{ color:c, fontWeight:600 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display:'flex', gap:'.7rem', flexWrap:'wrap' }}>
          <a href={tool.url} target="_blank" rel="noopener noreferrer"
            onClick={() => toast(`Opening ${tool.name}…`, 'var(--accent)', '🚀')}
            className="btn-glow"
            style={{
              flex:1, minWidth:120, background:'var(--accent)', color:'#000',
              padding:'.75rem 1.1rem', borderRadius:9, fontWeight:700,
              fontSize:'.85rem', textAlign:'center', display:'block',
            }}>
            Try Free →
          </a>
          <button
            onClick={() => { onBookmark(tool.id); toast(saved ? 'Removed' : `Saved ${tool.name}!`, 'var(--accent2)', '★'); }}
            style={{
              padding:'.75rem 1.1rem', borderRadius:9, fontWeight:600, fontSize:'.85rem',
              border:'1px solid var(--border)',
              background: saved ? 'rgba(124,58,237,.18)' : 'transparent',
              color: saved ? 'var(--accent2)' : 'var(--muted)',
              transition:'all .2s',
            }}>
            {saved ? '★ Saved' : '☆ Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
