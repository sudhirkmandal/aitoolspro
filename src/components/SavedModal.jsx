import { useEffect } from 'react';
import { TOOLS } from '../data/index';
import { toast } from './Toast';

export default function SavedModal({ bookmarks, onClose, onRemove }) {
  const saved = TOOLS.filter(t => bookmarks.includes(t.id));

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth:460 }}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.1rem',
                      marginBottom:'1.1rem', display:'flex', alignItems:'center', gap:'.5rem' }}>
          <span style={{ color:'var(--accent2)' }}>★</span> Saved Tools
          <span style={{
            background:'var(--accent2)', color:'#fff', borderRadius:'50%',
            width:22, height:22, fontSize:'.7rem',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>{saved.length}</span>
        </div>

        {saved.length === 0 ? (
          <div style={{ color:'var(--muted)', textAlign:'center', padding:'2rem 0', fontSize:'.85rem' }}>
            <div style={{ fontSize:'2.2rem', marginBottom:'.7rem' }}>🔖</div>
            No saved tools yet.<br />Click ☆ on any card to save it!
          </div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column', gap:'.7rem' }}>
            {saved.map(tool => (
              <div key={tool.id}
                style={{
                  display:'flex', alignItems:'center', gap:'.8rem',
                  background:'var(--surface2)', border:'1px solid var(--border)',
                  borderRadius:12, padding:'.8rem .9rem', transition:'border-color .2s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,229,255,.18)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
                <div style={{
                  width:38, height:38, borderRadius:10, fontSize:'1.2rem',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  background:tool.iconBg, border:'1px solid var(--border)', flexShrink:0,
                }}>{tool.icon}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.86rem',
                                whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
                    {tool.name}
                  </div>
                  <div style={{ color:'var(--accent)', fontSize:'.74rem', fontWeight:600 }}>{tool.price}</div>
                </div>
                <div style={{ display:'flex', gap:'.35rem', flexShrink:0 }}>
                  <a href={tool.url} target="_blank" rel="noopener noreferrer"
                    onClick={() => toast(`Opening ${tool.name}…`, 'var(--accent)', '🚀')}
                    style={{ background:'var(--accent)', color:'#000',
                             padding:'.35rem .75rem', borderRadius:6, fontSize:'.75rem', fontWeight:700 }}>
                    Try
                  </a>
                  <button
                    onClick={() => { onRemove(tool.id); toast(`Removed ${tool.name}`, 'var(--muted)', '✕'); }}
                    style={{
                      background:'rgba(248,113,113,.09)', border:'1px solid rgba(248,113,113,.22)',
                      color:'var(--red)', borderRadius:6, padding:'.35rem .6rem', fontSize:'.75rem',
                    }}>✕</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {saved.length > 0 && (
          <div style={{ marginTop:'1rem', paddingTop:'.9rem', borderTop:'1px solid var(--border)' }}>
            <button
              onClick={() => { saved.forEach(t => onRemove(t.id)); toast('Cleared all saved', 'var(--muted)', '🗑️'); }}
              style={{
                background:'transparent', border:'1px solid var(--border)',
                color:'var(--muted)', padding:'.38rem .9rem', borderRadius:7, fontSize:'.78rem',
                transition:'all .2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--red)'; e.currentTarget.style.color = 'var(--red)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}>
              🗑️ Clear All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
