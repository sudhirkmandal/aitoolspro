import { useState, useEffect, useCallback } from 'react';
import LS from './data/storage';

import Toast         from './components/Toast';
import Nav           from './components/Nav';
import Hero          from './components/Hero';
import ToolsSection  from './components/ToolsSection';
import FeaturedReview from './components/FeaturedReview';
import CategoriesSection from './components/CategoriesSection';
import CompareSection from './components/CompareSection';
import Newsletter    from './components/Newsletter';
import Footer        from './components/Footer';
import SavedModal    from './components/SavedModal';

const SECTION_IDS = ['home','tools','reviews','categories','compare','newsletter'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeFilter,  setActiveFilter]  = useState(() => LS.get('activeFilter', 'All'));
  const [bookmarks,     setBookmarks]     = useState(() => LS.get('bookmarks', []));
  const [showSaved,     setShowSaved]     = useState(false);

  /* Active section via IntersectionObserver */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { threshold: 0.32 }
    );
    SECTION_IDS.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  /* Bookmark toggle with localStorage sync */
  const toggleBookmark = useCallback(id => {
    setBookmarks(prev => {
      const next = prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id];
      LS.set('bookmarks', next);
      return next;
    });
  }, []);

  return (
    <div style={{ width:'100%', minHeight:'100vh', margin:0, padding:0 }}>
      <Toast />
      <Nav
        active={activeSection}
        bookmarks={bookmarks}
        onShowSaved={() => setShowSaved(true)}
      />
      <Hero />
      <ToolsSection
        bookmarks={bookmarks}
        onBookmark={toggleBookmark}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />
      <FeaturedReview />
      <CategoriesSection setActiveFilter={setActiveFilter} />
      <CompareSection bookmarks={bookmarks} onBookmark={toggleBookmark} />
      <Newsletter />
      <Footer />

      {showSaved && (
        <SavedModal
          bookmarks={bookmarks}
          onClose={() => setShowSaved(false)}
          onRemove={toggleBookmark}
        />
      )}
    </div>
  );
}
