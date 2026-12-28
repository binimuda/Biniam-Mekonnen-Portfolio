export const PROFILE = {
  monogram: 'BM',
  fullName: 'Biniam Mekonnen',
  location: 'Addis Ababa, Ethiopia',
  availability: 'Open to remote work',
  globalNote: 'Available worldwide',
  year: '2026',
  email: 'biniamsamuel50@gmail.com',
  phone: '+251 915 928 542',
  phoneHref: '+251915928542',
  linkedin: 'https://www.linkedin.com/in/biniam-mekonnen-3248409b/',
  github: 'https://github.com/binimuda',
  heroDisciplines: [
    'Oromo & Amharic Language Projects',
    'AI Evaluation',
    'Content Moderation',
    'Customer Support',
  ],
};

export const NAV_LINKS = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Project', href: '#project', index: '02' },
  { label: 'Experience', href: '#experience', index: '03' },
  { label: 'Skills', href: '#skills', index: '04' },
  { label: 'Approach', href: '#approach', index: '05' },
  { label: 'Contact', href: '#contact', index: '06' },
];

export const ABOUT = {
  eyebrow: '01 — About Me',
  headlineLine1: 'Language, technology',
  headlineAccent: 'and meaningful decisions.',
  paragraphs: [
    'I have experience in Meta content moderation and customer support, reviewing text, images, videos and advertisements based on platform policies. I am a native Oromo speaker with good English skills and knowledge of Amharic.',
    'I am currently focused on AI data annotation, language projects and AI evaluation, bringing together my language skills, attention to detail and experience working with digital content.',
  ],
  highlights: [
    { value: '03', label: 'Working Languages', detail: 'Oromo · Amharic · English' },
    { value: '2023—26', label: 'Trust & Safety', detail: 'Meta Content Moderation' },
    { value: 'AI Data', label: 'Current Focus', detail: 'Annotation & Evaluation' },
  ],
};

export const FEATURED_PROJECT = {
  eyebrow: '02 — Featured Project',
  index: '01',
  titleLine1: 'Oromo Language',
  titleLine2: '& AI Data Annotation',
  intro:
    'A portfolio practice project exploring how Oromo-language content can be organized, classified and reviewed for AI training and language technology.',
  meta: [
    { label: 'Language', value: 'Afaan Oromo' },
    { label: 'Project Type', value: 'Practice Project' },
    { label: 'Focus', value: 'Text Classification' },
  ],
  objectiveTitle: 'Project objective',
  objectiveCopy:
    'Demonstrate a structured approach to identifying text categories, understanding context and checking annotation consistency. Examples in this portfolio are independently created practice samples, not client work.',
  // Independently created illustrative Afaan Oromo practice samples
  specimens: [
    {
      id: 'classification',
      task: 'Text Classification',
      code: 'TASK-01',
      language: 'Afaan Oromo',
      sourceText:
        'Tajaajilli baankii mobaayilaa yeroo ammaa naannoo hedduutti saffisaan babalʼachaa jira.',
      englishGloss:
        'Mobile banking services are rapidly expanding across many regions right now.',
      label: 'Technology & Finance',
      confidence: 'High Consistency',
      rationale:
        'Primary subject references digital financial infrastructure ("baankii mobaayilaa") and regional adoption trend ("babalʼachaa jira").',
      tags: ['Domain: Fintech', 'Register: Formal', 'Intent: Informational'],
    },
    {
      id: 'sentiment',
      task: 'Sentiment Analysis',
      code: 'TASK-02',
      language: 'Afaan Oromo',
      sourceText:
        'Tajaajilli deeggarsa maamiltootaa harʼa argadhe baayʼee gaarii fi saffisaa ture.',
      englishGloss:
        'The customer support service I received today was very good and fast.',
      label: 'Positive',
      confidence: 'Clear Polarity',
      rationale:
        'Explicit evaluative modifiers ("baayʼee gaarii" — very good, "saffisaa" — fast) express unambiguous satisfaction with service quality.',
      tags: ['Polarity: +1', 'Aspect: Customer Support', 'Tone: Appreciative'],
    },
    {
      id: 'ner',
      task: 'Named Entity Recognition',
      code: 'TASK-03',
      language: 'Afaan Oromo',
      sourceText:
        'Finfinnee keessatti walgaʼiin teeknooloojii afaanii bara 2026 gaggeeffame.',
      englishGloss:
        'A language technology conference was held in Addis Ababa in 2026.',
      label: '2 Entities Tagged',
      confidence: 'Verified Span',
      rationale:
        'Accurate boundary detection preserves locative suffix separation for downstream low-resource NLP tokenizers.',
      entities: [
        { text: 'Finfinnee', type: 'LOC', meaning: 'Location (Addis Ababa)' },
        { text: '2026', type: 'DATE', meaning: 'Temporal Reference' },
      ],
      tags: ['Span: Exact', 'Schema: CoNLL-style', 'Script: Qubee'],
    },
  ],
};

export const EXPERIENCE = {
  eyebrow: '03 — Professional Experience',
  headlineLine1: 'Content moderation',
  headlineAccent: '& customer experience.',
  roles: [
    {
      organization: 'Meta Trust & Safety',
      period: '2023 — 2026',
      context: 'Majorel Ghana / Teleperformance',
      summary:
        'Content moderation experience at Majorel Ghana / Teleperformance, reviewing text, images, videos and advertisements according to platform policies and quality standards.',
      responsibilities: [
        'Content policy review',
        'Decision-making and quality checks',
        'Digital content evaluation',
        'Customer support and issue handling',
      ],
    },
  ],
};

export const SKILLS = {
  eyebrow: '04 — Skills & Languages',
  headlineLine1: 'What I bring',
  headlineAccent: 'to a project.',
  categories: [
    {
      number: '01',
      title: 'Language',
      items: [
        { name: 'Oromo', level: 'Native', score: 100 },
        { name: 'English', level: 'Good · Working', score: 84 },
        { name: 'Amharic', level: 'Working knowledge', score: 72 },
      ],
    },
    {
      number: '02',
      title: 'AI & Content',
      items: [
        { name: 'Text classification', level: 'Core Focus' },
        { name: 'Sentiment analysis', level: 'Core Focus' },
        { name: 'Named entity recognition', level: 'Annotation' },
        { name: 'Content moderation & AI evaluation', level: 'Experienced' },
      ],
    },
    {
      number: '03',
      title: 'Digital Skills',
      items: [
        { name: 'Microsoft Office', level: 'Proficient' },
        { name: 'Graphic design', level: 'Creative' },
        { name: 'AI tools', level: 'Workflow' },
      ],
    },
    {
      number: '04',
      title: 'Professional',
      items: [
        { name: 'Attention to detail', level: 'Precision' },
        { name: 'Policy-based decisions', level: 'Judgment' },
        { name: 'Customer experience', level: 'Communication' },
      ],
    },
  ],
};

export const APPROACH = {
  eyebrow: '05 — My Approach',
  headlineLine1: 'Clear process.',
  headlineAccent: 'Reliable results.',
  steps: [
    {
      number: '01',
      title: 'Understand',
      description: 'Read instructions and understand the task.',
      detail: 'Guidelines, edge cases, and cultural nuance are mapped before reviewing the first sample.',
    },
    {
      number: '02',
      title: 'Review',
      description: 'Check content carefully and consider context.',
      detail: 'Evaluate tone, phrasing, visual cues, and linguistic intent across Oromo, Amharic, or English.',
    },
    {
      number: '03',
      title: 'Classify',
      description: 'Apply the correct label or decision.',
      detail: 'Assign structured categories or policy determinations consistently without ambiguity.',
    },
    {
      number: '04',
      title: 'Quality check',
      description: 'Review work for consistency and accuracy.',
      detail: 'Audit boundary decisions and verify alignment against rubric standards before delivery.',
    },
  ],
};
