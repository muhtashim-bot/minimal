// All words and figures on the page. Change them here, not in the components.

export const CONTACT_EMAIL = 'hello@ifarmer.asia'; // stand-in until the investor relations address is confirmed
export const HOTLINE = '08008500800';
export const FOLON_APP = 'https://play.google.com/store/apps/details?id=asia.ifarmer.farmers';

export const nav = [
  { label: 'What we do', href: '#what-we-do' },
  { label: 'AI and data', href: '#ai-and-data' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export const opening = {
  title: 'We finance, supply, advise and buy from Bangladesh\u2019s smallholder farmers, and run it all on farm data.',
  reach: '320K+ farmers. 1,200+ iFarmer Centers in 42 districts.',
  photo: { name: 'center-farmers', alt: 'Farmers meeting at an iFarmer Center' },
};

export const services = [
  {
    name: 'Finance',
    figure: 'BDT 13.8B+',
    unit: 'facilitated',
    body: 'Collateral-free loans that fit the crop cycle and are repaid from the harvest sale.',
  },
  {
    name: 'Inputs and machinery',
    figure: '60K+',
    unit: 'registered retailers',
    body: 'Quality seed, fertilizer and machinery through KriShop retailers near every farm.',
  },
  {
    name: 'Advice and insurance',
    figure: 'BDT 596M',
    unit: 'risk covered',
    body: 'Advice in Bangla through the season, and cover for the bad ones.',
  },
  {
    name: 'Market linkage',
    figure: '280K+ t',
    unit: 'produce sold',
    body: 'A buyer for the harvest, at home and abroad, at a fair price.',
  },
];

export const ai = {
  intro:
    'Every service creates data. We use it to assess farmers no bank could assess before, to advise them in their own language, and to plan supply before the harvest.',
  stages: [
    { name: 'Data', body: 'Farmer profiles, voice, transactions, farm boundaries, soil, satellite, weather' },
    { name: 'Intelligence', body: 'Credit-risk, Bangla speech and language, geospatial and forecasting models' },
    { name: 'Engagement', body: 'Bangla Voice AI, Folon-AI, the Folon and Sofol apps, field teams' },
    { name: 'Action', body: 'Credit decisions, advice, input recommendations, crop alerts, procurement plans' },
  ],
  capabilities: [
    {
      name: 'Bangla Voice AI',
      status: 'live',
      body: 'One call in Bangla builds the farmer\u2019s profile, feeds the credit assessment, answers a question, takes an order and records a harvest plan.',
    },
    {
      name: 'Folon-AI',
      status: 'live',
      body: 'Farming advice any time, by text, voice or photo, from a knowledge base our agronomists review.',
    },
    { name: 'Farmer and credit intelligence', status: 'live', body: 'Scores farmers who have little or no formal credit history.' },
    { name: 'Soil intelligence', status: 'live', body: 'Fertilizer advice from a soil test in under ten minutes.' },
    { name: 'Field data (Sofol)', status: 'live', body: 'Turns field visits into reliable digital records.' },
    { name: 'Satellite and geospatial', status: 'pilot', body: 'Crop health across thousands of fields without a visit.' },
    { name: 'Livestock (Cowdy)', status: 'pilot', body: 'Heat cycles and early disease detection in dairy cattle.' },
    { name: 'Supply-chain forecasting', status: 'dev', body: 'Lets buyers see supply before the harvest.' },
  ] as const,
  responsible:
    'People make credit decisions and agronomists review advice. Farmer data is collected with consent and used only to provide our services.',
};

export const statusLabel = { live: 'Live', pilot: 'Pilot', dev: 'In development' } as const;

export const team = [
  { name: 'Fahad Ifaz', role: 'Co-founder and CEO' },
  { name: 'Jamil M Akbar', role: 'Co-founder and COO' },
  { name: 'Makame Mahmud', role: 'Chief Financial Officer' },
  { name: 'Tahmid Hasan', role: 'Vice President, Revenue' },
  { name: 'Forhad Julfiker Rafel', role: 'Vice President, Field Operations' },
  { name: 'Abu Saleh Muhammad Pushon', role: 'Head of Data Science' },
];

export const backers =
  'Backed by IDLC Asset Management, Falcon Network, B-Briddhi, Accelerating Asia, Zayn Capital, Millville Opportunities and Startup Bangladesh. Funding products are overseen by an independent Shariah Board.';

export const contact = {
  title: 'Talk to us about investing or lending.',
  button: 'Email us',
};
