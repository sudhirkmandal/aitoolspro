import { useState, useCallback } from 'react';

/* Singleton fn — call toast() from anywhere after <Toast/> mounts */
let _fn = null;
export const toast = (msg, color = 'var(--accent)', icon = '') => _fn?.(msg, color, icon);

export default function Toast() {
  const [t,      setT]      = useState(null);
  const [hiding, setHiding] = useState(false);

  _fn = useCallback((msg, color, icon) => {
    setHiding(false);
    setT({ msg, color, icon });
    setTimeout(() => { setHiding(true); setTimeout(() => setT(null), 310); }, 3000);
  }, []);

  if (!t) return null;
  return (
    <div className={`toast${hiding ? ' hide' : ''}`}>
      <div className="toast-dot" style={{ background: t.color, boxShadow: `0 0 7px ${t.color}` }} />
      {t.icon && <span style={{ fontSize: '.9rem' }}>{t.icon}</span>}
      <span>{t.msg}</span>
    </div>
  );
}
