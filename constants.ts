import { Product, ProductCategory } from './types';

export const GITHUB_URL = 'https://github.com/NA-Ag';
export const HUB_REPO_URL = 'https://github.com/NA-Ag/penko-software-hub';
export const VOX_STEAM_URL = 'https://store.steampowered.com/app/4836870/Penko_Vox_Japanese/';
// Store link tagged so Steamworks' UTM analytics show which part of our site sent the visit.
// Nothing is tracked on our own site; the tags only travel with the click to Steam.
export const voxSteamLink = (placement: string) =>
  `${VOX_STEAM_URL}?utm_source=penkosoftware.org&utm_medium=website&utm_campaign=${placement}`;
export const VOX_PLATFORMS = ['Windows', 'Linux', 'Steam Deck'];
export const VOX_FORUMS_URL = 'https://steamcommunity.com/app/4836870/discussions/';
// Penko Vox: Japanese languages. The interface and subtitles are available in all of these;
// spoken audio (the tutor's voice) is Japanese only, since it's the language being learned.
export const VOX_LANGUAGES = [
  { code: 'en', audio: false },
  { code: 'fr', audio: false },
  { code: 'de', audio: false },
  { code: 'ja', audio: true },
  { code: 'ko', audio: false },
  { code: 'es-419', audio: false },
  { code: 'vi', audio: false },
  { code: 'cs', audio: false },
  { code: 'pt-BR', audio: false },
  { code: 'ru', audio: false },
  { code: 'uk', audio: false },
  { code: 'sk', audio: false },
];
// Third-party components in Penko Vox: Japanese, shown on /vox/credits/. Licences were
// checked against each project's official repository or model card (Sept 2026); keep this
// list in sync with the app's own credits screen when components change.
export const VOX_CREDITS = [
  { id: 'qwen', name: 'Qwen3.5', by: 'Qwen team, Alibaba Cloud', licence: 'Apache License 2.0', url: 'https://huggingface.co/Qwen' },
  { id: 'llamacpp', name: 'llama.cpp', by: 'ggml.org', licence: 'MIT License', url: 'https://github.com/ggml-org/llama.cpp' },
  { id: 'kotobawhisper', name: 'kotoba-whisper', by: 'Kotoba Technologies', licence: 'Apache License 2.0', url: 'https://huggingface.co/kotoba-tech' },
  { id: 'whispercpp', name: 'whisper.cpp', by: 'ggml.org', licence: 'MIT License', url: 'https://github.com/ggml-org/whisper.cpp' },
  { id: 'reazonspeech', name: 'ReazonSpeech', by: 'Reazon Human Interaction Lab', licence: 'Apache License 2.0', url: 'https://huggingface.co/reazon-research' },
  { id: 'sherpaonnx', name: 'sherpa-onnx', by: 'k2-fsa', licence: 'Apache License 2.0', url: 'https://github.com/k2-fsa/sherpa-onnx' },
  { id: 'silerovad', name: 'Silero VAD', by: 'Silero Team', licence: 'MIT License', url: 'https://github.com/snakers4/silero-vad' },
  { id: 'kokoro', name: 'Kokoro', by: 'hexgrad', licence: 'Apache License 2.0', url: 'https://huggingface.co/hexgrad/Kokoro-82M' },
  { id: 'kuromoji', name: 'kuromoji.js', by: 'Takuya Asano', licence: 'Apache License 2.0', url: 'https://github.com/takuyaa/kuromoji.js' },
  { id: 'jmdict', name: 'JMdict', by: 'Electronic Dictionary Research and Development Group (EDRDG)', licence: 'Creative Commons Attribution-ShareAlike 4.0', url: 'https://www.edrdg.org/edrdg/licence.html' },
  { id: 'wanakana', name: 'WanaKana', by: 'WaniKani', licence: 'MIT License', url: 'https://github.com/WaniKani/WanaKana' },
  { id: 'tsfsrs', name: 'ts-fsrs', by: 'Open Spaced Repetition', licence: 'MIT License', url: 'https://github.com/open-spaced-repetition/ts-fsrs' },
  { id: 'threejs', name: 'three.js', by: 'three.js authors', licence: 'MIT License', url: 'https://github.com/mrdoob/three.js' },
  { id: 'react', name: 'React', by: 'Meta Platforms, Inc. and affiliates', licence: 'MIT License', url: 'https://github.com/facebook/react' },
  { id: 'electron', name: 'Electron', by: 'OpenJS Foundation and Electron contributors', licence: 'MIT License', url: 'https://github.com/electron/electron' },
  { id: 'chromium', name: 'Chromium', by: 'The Chromium Authors', licence: 'BSD 3-Clause License and others', url: 'https://www.chromium.org/' },
  { id: 'steamworksjs', name: 'steamworks.js', by: 'ceifa', licence: 'MIT License', url: 'https://github.com/ceifa/steamworks.js' },
] as const;
export type VoxCreditId = (typeof VOX_CREDITS)[number]['id'];

export const CONTACT_EMAIL = 'contact@penkosoftware.org';

// Apps open for volunteer testing (the Volunteer page). The web version of Penko Cuentas Claras is a separate
// Flutter build hosted on its own subdomain (GitHub Pages, like adventure.penkosoftware.org).
export const CUENTAS_WEB_URL = 'https://cuentas.penkosoftware.org/';

export const NEXT_UP_IDS: string[] = [];

const junior: Product = {
  id: 'penko-junior',
  name: 'Penko Jr',
  description: 'Read illustrated stories together, choose an ending or make a book of your own. Explore numbers, practise typing and build a first game with Penko.',
  category: ProductCategory.GAMES,
  iconName: 'BookOpen',
  repoUrl: 'https://github.com/NA-Ag/penko-jr',
  liveUrl: 'https://jr.penkosoftware.org/',
  features: ['Interactive stories', 'Story creator', 'Numbers and logic', 'First steps in coding', '16 Languages', 'Works Offline'],
  status: 'beta',
};

export const PRODUCTS: Product[] = [
  // ===== ACTIVE PROJECTS =====

  // Learning
  {
    id: 'penko-adventure',
    name: 'Penko Adventure',
    description: "Type your next move in a retro adventure. Explore, talk to companions and tap unfamiliar words for help. Classic runs offline.",
    category: ProductCategory.GAMES,
    iconName: 'Gamepad2',
    repoUrl: 'https://github.com/NA-Ag/penko-adventure',
    liveUrl: 'https://adventure.penkosoftware.org/',
    features: ['103 practice languages', 'Word lookup', 'Story choices', 'Text-to-Speech', 'Works Offline', 'No Account Needed'],
    status: 'alpha',
  },

  // Office Suite
  {
    id: 'penko-writer',
    name: 'Penko Writer',
    description: "Draft a letter or a book offline. Review edits, format equations and export to DOCX or PDF. Turn on the encrypted workspace for sensitive drafts.",
    category: ProductCategory.OFFICE,
    iconName: 'FileText',
    repoUrl: 'https://github.com/NA-Ag/penko-writer',
    liveUrl: 'https://writer.penkosoftware.org/',
    features: ['DOCX Import/Export', 'PDF Export', 'Track Changes', 'LaTeX Equations', 'Encrypted workspace', 'Works Offline'],
    status: 'beta',
  },

  {
    id: 'penko-calc',
    name: 'Penko Calc',
    description: "Build a budget, explore a spreadsheet with charts and dashboards, or automate repeated steps with Penko Script.",
    category: ProductCategory.OFFICE,
    iconName: 'Table',
    repoUrl: 'https://github.com/NA-Ag/penko-calc',
    liveUrl: 'https://calc.penkosoftware.org/',
    features: ['CSV Import/Export', 'Charts & Graphs', 'Interactive Dashboards', 'Data Validation', 'Works Offline'],
    status: 'beta',
    isNew: true,
  },
  {
    id: 'penko-show',
    name: 'Penko Show',
    description: "Turn an outline into slides. Add narration, drawings and 3D objects, then rehearse with presenter notes.",
    category: ProductCategory.OFFICE,
    iconName: 'Presentation',
    repoUrl: 'https://github.com/NA-Ag/penko-show',
    liveUrl: 'https://show.penkosoftware.org/',
    features: ['Templates', 'Presenter Mode', 'Multimedia Support', 'Narration', 'Works Offline'],
    status: 'beta',
    isNew: true,
  },
  {
    id: 'penko-paint',
    name: 'Penko Paint',
    description: "Sketch on separate layers, retouch a photo or open a layered OpenRaster to keep working on it.",
    category: ProductCategory.OFFICE,
    iconName: 'Palette',
    repoUrl: 'https://github.com/NA-Ag/penko-paint',
    liveUrl: 'https://paint.penkosoftware.org/',
    features: ['Drawing tools', 'Layers', 'Filters & Effects', 'Export Formats', 'Works Offline'],
    status: 'beta',
    isNew: true,
  },
  {
    id: 'penko-thought',
    name: 'Penko Thought',
    description: "Connect notes on a visual board, organize a notebook and turn ideas into study cards.",
    category: ProductCategory.OFFICE,
    iconName: 'Notebook',
    repoUrl: 'https://github.com/NA-Ag/penko-thought',
    liveUrl: 'https://thought.penkosoftware.org/',
    features: ['Visual boards', 'Study cards', 'Tags & Search', 'Markdown Support', 'Works Offline'],
    status: 'beta',
    isNew: true,
  },
  {
    id: 'penko-pdf',
    name: 'Penko PDF',
    description: "Combine pages, make scans searchable in English or Spanish and extract tables for Calc.",
    category: ProductCategory.OFFICE,
    iconName: 'FileType',
    repoUrl: 'https://github.com/NA-Ag/penko-pdf',
    liveUrl: 'https://pdf.penkosoftware.org/',
    features: ['PDF Editing', 'Merge & Split', 'Format Conversion', 'Export Options', 'Works Offline'],
    status: 'beta',
    isNew: true,
  },
  {
    id: 'penko-forms',
    name: 'Penko Forms',
    description: "Build a bilingual survey or quiz. Share an HTML file, collect the returned files and review the results.",
    category: ProductCategory.OFFICE,
    iconName: 'ClipboardList',
    repoUrl: 'https://github.com/NA-Ag/penko-forms',
    liveUrl: 'https://forms.penkosoftware.org/',
    features: ['Question banks', 'Conditional questions', 'Grading', 'Reporting', 'Works Offline'],
    status: 'beta',
    isNew: true,
  },

  // Music Platform
  {
    id: 'penko-tune',
    name: 'Penko Tune',
    description: "A private player for the music you own. Follow synced lyrics and shape the sound with a 10-band equalizer. Your library stays on your device with no account, and you can listen together with friends over an encrypted peer-to-peer connection.",
    category: ProductCategory.MUSIC,
    iconName: 'Music',
    repoUrl: 'https://github.com/NA-Ag/penko-tune',
    liveUrl: 'https://tune.penkosoftware.org/',
    features: ['10-Band Equalizer', '8 Visualizers', 'Gapless & Crossfade', 'Synced Lyrics', 'Encrypted P2P Sharing', 'Listen Together'],
    status: 'beta',
    version: 'v0.1.1'
  },

  // Learning
  {
    id: 'penko-typing',
    name: 'Penko Typing',
    description: "Build accuracy with guided finger placement, then beat your best score across 14 keyboard layouts.",
    category: ProductCategory.GAMES,
    iconName: 'Keyboard',
    repoUrl: 'https://github.com/NA-Ag/penko-typing',
    liveUrl: 'https://typing.penkosoftware.org/',
    features: ['14 Keyboard Layouts', 'Finger Placement Guide', '10-stage course', 'Local High Scores', 'Works Offline', 'No Account Needed'],
    status: 'rc',
  },

  // Learning
  {
    id: 'penko-reader',
    name: 'Penko Reader',
    description: "Read your books offline, listen to a chapter or mark up a PDF. Switch to one word at a time to practise speed reading. No account, and nothing leaves your device.",
    category: ProductCategory.STUDY,
    iconName: 'BookOpen',
    repoUrl: 'https://github.com/NA-Ag/penko-reader',
    liveUrl: 'https://reader.penkosoftware.org/',
    features: ['RSVP Speed Reading', 'EPUB, PDF & More', 'Read Aloud', 'OpenDyslexic Font', 'Reading Drills', 'Works Offline'],
    status: 'beta',
    version: 'v3.0.0-beta',
    isNew: true
  },

  // Learning
  {
    id: 'penko-soroban',
    name: 'Penko Soroban',
    description: "Move your first bead on a Japanese abacus and work up to mental arithmetic in 31 lessons with Penko. Works offline, no account.",
    category: ProductCategory.STUDY,
    iconName: 'Calculator',
    repoUrl: 'https://github.com/NA-Ag/penko-soroban',
    liveUrl: 'https://soroban.penkosoftware.org/',
    features: ['Guided Lessons', 'Virtual Soroban', 'Flash Anzan', 'Kyu/Dan Exams', '16 Languages', 'Works Offline'],
    status: 'rc',
  },

  junior,

  // ===== COMING SOON PROJECTS =====

  // Office Suite
  {
    id: 'penko-access',
    name: 'Penko Access',
    description: 'Secure document sharing and collaboration platform with granular permissions and access controls.',
    category: ProductCategory.OFFICE,
    iconName: 'FolderLock',
    features: ['Secure Sharing', 'Access Controls', 'Version History', 'Audit Logs', 'Encryption', 'Offline Access'],
    status: 'coming-soon'
  },
  {
    id: 'penko-insight',
    name: 'Penko Insight',
    description: 'Business intelligence and data visualization tool for turning numbers into actionable insights.',
    category: ProductCategory.OFFICE,
    iconName: 'BarChart3',
    features: ['Data Connectors', 'Interactive Dashboards', 'Custom Reports', 'Real-time Analytics', 'Export Options', 'Offline Mode'],
    status: 'coming-soon'
  },
  {
    id: 'penko-publish',
    name: 'Penko Publish',
    description: 'Professional document publishing platform for creating and sharing beautiful content online.',
    category: ProductCategory.OFFICE,
    iconName: 'BookOpen',
    features: ['Beautiful Layouts', 'SEO Optimized', 'Custom Domains', 'Analytics', 'Export Options', 'Collaboration'],
    status: 'coming-soon'
  },

  // Creative Tools
  {
    id: 'penko-vector',
    name: 'Penko Vector',
    description: 'Vector graphics editor for creating logos, icons, and illustrations. A free alternative to Adobe Illustrator.',
    category: ProductCategory.CREATIVE,
    iconName: 'PenTool',
    features: ['Vector Editing', 'SVG Export', 'Path Tools', 'Layers', 'Offline Mode'],
    status: 'coming-soon'
  },
  {
    id: 'penko-image',
    name: 'Penko Image',
    description: 'Photo editing and image manipulation tool. A free alternative to Adobe Photoshop.',
    category: ProductCategory.CREATIVE,
    iconName: 'Image',
    features: ['Layer Support', 'Filters & Effects', 'RAW Support', 'Batch Processing', 'Offline Mode'],
    status: 'coming-soon'
  },
  {
    id: 'penko-cut',
    name: 'Penko Cut',
    description: 'Digital design and cutting tool for creating patterns and designs for cutting machines.',
    category: ProductCategory.CREATIVE,
    iconName: 'Scissors',
    features: ['Pattern Creation', 'Export Formats', 'Machine Support', 'Templates', 'Offline Mode'],
    status: 'coming-soon'
  },

  // Enterprise Suite
  {
    id: 'penko-db',
    name: 'Penko DB',
    description: 'Database management interface with session management, multi-tab querying, and visual explain plans. A free alternative to Oracle SQL Developer.',
    category: ProductCategory.ENTERPRISE,
    iconName: 'Database',
    features: ['Multi-Database', 'Query Builder', 'Visual Tools', 'Session Management', 'Export Options', 'Desktop App'],
    status: 'coming-soon'
  },
  {
    id: 'penko-campus',
    name: 'Penko Campus',
    description: 'Learning management system for schools and universities with course management, assignments, and grading.',
    category: ProductCategory.ENTERPRISE,
    iconName: 'GraduationCap',
    features: ['Course Management', 'Assignments', 'Grading', 'Student Portal', 'Analytics', 'Self-Hosted'],
    status: 'coming-soon'
  },
  {
    id: 'penko-hcm',
    name: 'Penko HCM',
    description: 'Human capital management system for HR, payroll, and employee management. A free, local alternative to cloud HCM.',
    category: ProductCategory.ENTERPRISE,
    iconName: 'Users',
    features: ['HR Management', 'Payroll', 'Time Tracking', 'Performance Reviews', 'Self-Hosted', 'Privacy-First'],
    status: 'coming-soon'
  },
  {
    id: 'penko-erp',
    name: 'Penko ERP',
    description: 'Enterprise resource planning system for managing business operations, inventory, and finance. A free, local alternative to SAP.',
    category: ProductCategory.ENTERPRISE,
    iconName: 'Building2',
    features: ['Inventory', 'Finance', 'CRM', 'Supply Chain', 'Reporting', 'Self-Hosted'],
    status: 'coming-soon'
  },

  // Privacy & Security
  {
    id: 'penko-private',
    name: 'Penko Private',
    description: 'Privacy protection and data anonymization tool for keeping your personal information secure.',
    category: ProductCategory.PRIVACY,
    iconName: 'Shield',
    features: ['Data Anonymization', 'Privacy Analysis', 'Secure Storage', 'Offline Mode', 'Open Source', 'No Tracking'],
    status: 'coming-soon'
  },

  // Health & Wellness
  {
    id: 'penko-glow',
    name: 'Penko Glow',
    description: 'Personal transformation and wellness system with analysis, planning, and guidance for self-improvement. Powered by glowscope.app.',
    category: ProductCategory.WELLNESS,
    iconName: 'Sun',
    features: ['Personal Analysis', 'Goal Planning', 'Progress Tracking', 'Professional Guidance', 'Privacy-First', 'Mobile App'],
    status: 'coming-soon'
  }
];
