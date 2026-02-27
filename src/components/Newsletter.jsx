import { useState } from 'react';
import LS from '../data/storage';
import useReveal from '../hooks/useReveal';
import { toast } from './Toast';

export default function Newsletter() {
  const ref = useReveal('', 100);
  const [email,  setEmail]  = useState(() => LS.get('nlEmail', ''));
  const [subbed, setSubbed] = useState(() => LS.get('nlSubbed', false));

  const submit = () => {
    if (!email || !email.includes('@')) {
      toast('Please enter a valid email', 'var(--red)', '❌');
      return;
    }
    setSubbed(true);
    LS.set('nlSubbed', true);
    LS.set('nlEmail', email);
    toast('🎉 Welcome aboard!', 'var(--green)', '🎉');
  };

  return (
    <section id="newsletter" style={{ width:'100%', padding:'6rem 6%', background:'var(--surface)', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(circle at 50% 50%,rgba(124,58,237,.07) 0%,transparent 60%)', pointerEvents:'none' }} />

      <div ref={ref} style={{
        background:'linear-gradient(135deg,rgba(124,58,237,.11),rgba(0,229,255,.06))',
        border:'1px solid rgba(124,58,237,.22)', borderRadius:26, textAlign:'center',
        padding:'clamp(2rem,5vw,3.5rem) clamp(1.5rem,4vw,3rem)',
        maxWidth:660, margin:'0 auto', position:'relative', overflow:'hidden',
        boxShadow:'0 35px 90px rgba(0,0,0,.28)',
      }}>
        {/* Rings */}
        <div style={{ position:'absolute', width:380, height:380, borderRadius:'50%', border:'1px solid rgba(124,58,237,.12)', top:'50%', left:'50%', transform:'translate(-50%,-50%)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', width:560, height:560, borderRadius:'50%', border:'1px solid rgba(0,229,255,.055)', top:'50%', left:'50%', transform:'translate(-50%,-50%)', pointerEvents:'none' }} />

        <div style={{ fontSize:'1.8rem', marginBottom:'.7rem', animation:'floatY 3s ease-in-out infinite' }}>📬</div>

        <h2 style={{
          fontFamily:"'Syne',sans-serif", fontSize:'clamp(1.2rem,3vw,1.65rem)',
          fontWeight:800, marginBottom:'.65rem', letterSpacing:'-.4px', position:'relative',
        }}>
          Get Exclusive <span className="shimmer-text">AI Tool Deals</span>
        </h2>
        <p style={{ color:'var(--muted)', marginBottom:'1.8rem', fontSize:'.8rem', lineHeight:1.7, position:'relative' }}>
          Join 48,000+ readers who get weekly reviews, discount codes, and early access to new tools — every Tuesday.
        </p>

        {subbed ? (
          <div>
            <div style={{
              background:'rgba(74,222,128,.09)', border:'1px solid rgba(74,222,128,.22)',
              color:'var(--green)', padding:'.9rem 1.8rem', borderRadius:10,
              fontWeight:600, fontSize:'.82rem', marginBottom:'.9rem',
              animation:'fadeUp .4s ease both',
            }}>
              🎉 Subscribed: <strong>{email}</strong>
            </div>
            <button
              onClick={() => { setSubbed(false); setEmail(''); LS.set('nlSubbed',false); LS.set('nlEmail',''); toast('Unsubscribed.','var(--muted)','👋'); }}
              style={{
                background:'transparent', border:'1px solid var(--border)',
                color:'var(--muted)', padding:'.42rem 1.1rem',
                borderRadius:7, fontSize:'.78rem', transition:'all .2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--red)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
              Unsubscribe
            </button>
          </div>
        ) : (
          <div className="nl-form"
            style={{ display:'flex', gap:'.7rem', maxWidth:420, margin:'0 auto', flexWrap:'wrap', justifyContent:'center', position:'relative' }}>
            <input
              type="email" placeholder="your@email.com"
              value={email}
              onChange={e => { setEmail(e.target.value); LS.set('nlEmail', e.target.value); }}
              onKeyDown={e => e.key === 'Enter' && submit()}
              style={{
                flex:1, minWidth:180,
                background:'rgba(255,255,255,.055)', border:'1px solid rgba(255,255,255,.09)',
                borderRadius:9, padding:'.7rem .95rem', color:'var(--text)',
                fontSize:'.82rem', outline:'none', transition:'border .2s',
              }}
              onFocus={e  => e.target.style.borderColor = 'rgba(0,229,255,.38)'}
              onBlur={e   => e.target.style.borderColor = 'rgba(255,255,255,.09)'}
            />
            <button onClick={submit} className="btn-glow"
              style={{
                background:'var(--accent)', color:'#000', padding:'.7rem 1.3rem',
                borderRadius:9, fontWeight:700, fontSize:'.82rem',
                boxShadow:'0 0 26px rgba(0,229,255,.28)',
              }}>
              Subscribe Free
            </button>
          </div>
        )}

        <div style={{ fontSize:'.7rem', color:'var(--muted)', marginTop:'.75rem', opacity:.72, position:'relative' }}>
          🔒 No spam, ever. Unsubscribe anytime.
        </div>
      </div>
    </section>
  );
}
