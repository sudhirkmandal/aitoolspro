import { useState } from 'react';
import { TOOLS, FILTERS } from '../data/index';
import LS from '../data/storage';
import useReveal from '../hooks/useReveal';
import ToolCard from './ToolCard';
import ToolModal from './ToolModal';
import { toast } from './Toast';

export default function ToolsSection({ bookmarks, onBookmark, activeFilter, setActiveFilter }) {
  const [modal, setModal] = useState(null);
  const titleRef = useReveal('from-left');

  const filtered = activeFilter === 'All'
    ? TOOLS
    : TOOLS.filter(t => t.category === activeFilter || t.tags.some(tg => tg === activeFilter));

  return (
    <section id="tools" style={{ width:'100%', padding:'6rem 6%', background:'var(--surface)' }}>

      {/* Header */}
      <div className="tools-header"
        style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end',
                 marginBottom:'3rem', gap:'1.2rem', flexWrap:'wrap' }}>
        <div ref={titleRef}>
          <div className="section-label"><span />Handpicked</div>
          <div className="sec-title" style={{
            fontFamily:"'Syne',sans-serif", fontSize:'clamp(1.5rem,3vw,2.2rem)',
            fontWeight:800, letterSpacing:'-1px', lineHeight:1.08,
          }}>
            Top AI Tools<br /><span style={{ color:'var(--accent)' }}>This Month</span>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display:'flex', gap:'.45rem', flexWrap:'wrap' }}>
          {FILTERS.map(f => (
            <button key={f}
              onClick={() => {
                setActiveFilter(f);
                LS.set('activeFilter', f);
                toast(`Showing ${f === 'All' ? 'all' : f} tools`, 'var(--accent)', '🔍');
              }}
              style={{
                padding:'.38rem .95rem', borderRadius:7, fontSize:'.78rem', fontWeight:500,
                border: activeFilter === f ? '1px solid var(--accent)' : '1px solid var(--border)',
                background: activeFilter === f ? 'var(--accent)' : 'rgba(255,255,255,.03)',
                color: activeFilter === f ? '#000' : 'var(--muted)',
                transition:'all .22s',
              }}
            >{f}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="tools-grid-inner" style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fill,minmax(285px,1fr))',
        gap:'1.3rem', width:'100%',
      }}>
        {filtered.map((tool, i) => (
          <ToolCard key={tool.id} tool={tool} delay={i * 75}
            bookmarks={bookmarks} onBookmark={onBookmark} onOpen={setModal} />
        ))}
      </div>

      {modal && (
        <ToolModal tool={modal} onClose={() => setModal(null)}
          bookmarks={bookmarks} onBookmark={onBookmark} />
      )}
    </section>
  );
}
