export const TOOLS = [
  {
    id: 'claude', icon: '🤖', name: 'Claude AI',
    desc: 'The most capable AI assistant for writing, analysis, coding, and brainstorming. Handles complex tasks with remarkable accuracy.',
    tags: ['Writing','Analysis','Coding'],
    rating: 4.9, badge: '🔥 HOT', commission: 'Up to 25%',
    iconBg: 'linear-gradient(135deg,#7c3aed44,#7c3aed22)',
    price: '$20/mo', trial: 'Free plan', category: 'Writing', url: 'https://claude.ai',
  },
  {
    id: 'jasper', icon: '✍️', name: 'Jasper AI',
    desc: 'Industry-leading AI copywriting tool. Generate marketing copy, blog posts, and social content at scale with brand voice controls.',
    tags: ['Copywriting','Marketing','SEO'],
    rating: 4.8, badge: null, commission: '30% recurring',
    iconBg: 'linear-gradient(135deg,#00e5ff22,#00e5ff11)',
    price: '$39/mo', trial: '7 days', category: 'Writing', url: 'https://jasper.ai',
  },
  {
    id: 'mj', icon: '🎨', name: 'Midjourney v7',
    desc: 'The gold standard for AI image generation. Create stunning visuals, product mockups, and artistic images with simple text prompts.',
    tags: ['Image Gen','Design','Art'],
    rating: 4.7, badge: 'NEW', commission: '20% commission',
    iconBg: 'linear-gradient(135deg,#f59e0b33,#f59e0b11)',
    price: '$10/mo', trial: 'Limited', category: 'Images', url: 'https://midjourney.com',
  },
  {
    id: 'synthesia', icon: '📹', name: 'Synthesia',
    desc: 'Create professional AI-powered video content with realistic avatars. No camera, studio, or actors needed. Perfect for training.',
    tags: ['Video','Avatars','Training'],
    rating: 4.6, badge: null, commission: '40% first year',
    iconBg: 'linear-gradient(135deg,#4ade8033,#4ade8011)',
    price: '$22/mo', trial: 'Free plan', category: 'Video', url: 'https://synthesia.io',
  },
  {
    id: 'copilot', icon: '💻', name: 'GitHub Copilot',
    desc: 'AI pair programmer that helps you write code faster. Autocompletes code, suggests functions, and explains in plain English.',
    tags: ['Coding','Dev Tools','AI'],
    rating: 4.8, badge: null, commission: '15% per referral',
    iconBg: 'linear-gradient(135deg,#f8717133,#f8717111)',
    price: '$10/mo', trial: '30 days', category: 'Coding', url: 'https://github.com/features/copilot',
  },
  {
    id: 'suno', icon: '🎵', name: 'Suno AI',
    desc: 'Generate full songs with lyrics and music from text prompts. The fastest-growing AI music tool with millions of creators worldwide.',
    tags: ['Music','Audio','Creative'],
    rating: 4.5, badge: 'TRENDING', commission: '25% recurring',
    iconBg: 'linear-gradient(135deg,#a78bfa33,#a78bfa11)',
    price: '$8/mo', trial: 'Free plan', category: 'All', url: 'https://suno.ai',
  },
];

export const CATEGORIES = [
  { icon:'✍️', name:'AI Writing',        count:24, filter:'Writing', color:'#00e5ff', desc:'Blogs, copy & content'  },
  { icon:'🎨', name:'Image Generation',  count:18, filter:'Images',  color:'#f59e0b', desc:'Art & design tools'     },
  { icon:'📹', name:'AI Video',          count:15, filter:'Video',   color:'#f87171', desc:'Video & avatar makers'  },
  { icon:'💻', name:'Coding Assistants', count:12, filter:'Coding',  color:'#4ade80', desc:'Dev & coding tools'     },
  { icon:'🎵', name:'AI Music',          count: 9, filter:'All',     color:'#a78bfa', desc:'Songs & audio gen'      },
  { icon:'📊', name:'Productivity',      count:21, filter:'All',     color:'#38bdf8', desc:'Workflow automation'    },
  { icon:'🤝', name:'Sales & CRM',       count:11, filter:'All',     color:'#fb923c', desc:'Pipeline & outreach'    },
  { icon:'📢', name:'Social Media',      count:16, filter:'All',     color:'#e879f9', desc:'Posts & scheduling'     },
];

export const COMPARISON = [
  { rank:1, id:'jasper',    icon:'✍️', name:'Jasper AI',      sub:'AI Copywriting', stars:5, rating:4.9, bestFor:'Content teams', price:'$39/mo', trial:'7 days',    url:'https://jasper.ai' },
  { rank:2, id:'mj',        icon:'🎨', name:'Midjourney',     sub:'AI Image Gen',   stars:5, rating:4.8, bestFor:'Designers',     price:'$10/mo', trial:'Limited',   url:'https://midjourney.com' },
  { rank:3, id:'copilot',   icon:'💻', name:'GitHub Copilot', sub:'AI Coding',      stars:5, rating:4.8, bestFor:'Developers',    price:'$10/mo', trial:'30 days',   url:'https://github.com/features/copilot' },
  { rank:4, id:'synthesia', icon:'📹', name:'Synthesia',      sub:'AI Video',       stars:4, rating:4.6, bestFor:'L&D teams',     price:'$22/mo', trial:'Free plan', url:'https://synthesia.io' },
  { rank:5, id:'suno',      icon:'🎵', name:'Suno AI',        sub:'AI Music',       stars:4, rating:4.5, bestFor:'Creators',      price:'$8/mo',  trial:'Free plan', url:'https://suno.ai' },
];

export const SCORE_BARS = [
  { label:'Ease of Use',    score:9.2, pct:92 },
  { label:'Output Quality', score:8.8, pct:88 },
  { label:'Value/Money',    score:8.2, pct:82 },
  { label:'Features',       score:9.5, pct:95 },
  { label:'Support',        score:8.7, pct:87 },
];

export const FILTERS = ['All','Writing','Images','Video','Coding'];
