export const PRIMARY_DEMO_CONTACT_ID = 'person_demo_lilei';
export const PRIMARY_DEMO_EVENT_ID = 'event_demo_campaign';

export const DEMO_NETWORK_CONTACTS = Object.freeze([
  {
    personId: PRIMARY_DEMO_CONTACT_ID,
    name: 'Weihao Lin',
    tags: ['london-builder-event', 'uk-university', 'organiser', 'builder-community', 'fictional-background', 'public-profile'],
    notes: 'London builder-community organiser at a UK university. Friendly and easy to collaborate with. Shared public social profiles for the demo.',
    updatedAtOffsetMinutes: -20,
    nextFollowUpOffsetMinutes: 2 * 24 * 60,
    identities: [
      {
        identityId: 'identity_demo_weihao_x',
        platform: 'x',
        handle: '@weihao_demo',
        url: 'https://example.com/social/weihao-lin',
        note: 'Fictional public social profile',
      },
      {
        identityId: 'identity_demo_weihao_linkedin',
        platform: 'linkedin',
        handle: '',
        url: 'https://example.com/profile/weihao-lin',
        note: 'Fictional professional profile',
      },
    ],
    interactions: [
      {
        interactionId: 'interaction_demo_weihao_intro',
        happenedAtOffsetMinutes: -140,
        summary: 'Met through a London builder-community event.',
        evidence: 'Fictional background detail for the demo contact.',
      },
      {
        interactionId: 'interaction_demo_weihao_followup',
        happenedAtOffsetMinutes: -80,
        summary: 'Talked about builder communities, operator dashboards, and how SocialOS could support organiser follow-up.',
        evidence: 'Shared public profiles and felt like a natural design-partner contact for the demo loop.',
      },
    ],
  },
  {
    personId: 'person_demo_ayaan_kareem',
    name: 'Ayaan Kareem',
    tags: ['london-builder-event', 'uk-university', 'organiser', 'open-source-project'],
    notes: 'London builder-community organiser at a UK university. Interviewed a fictional open-source project creator.',
    updatedAtOffsetMinutes: -30,
    identities: [],
    interactions: [
      {
        interactionId: 'interaction_demo_ayaan_intro',
        happenedAtOffsetMinutes: -120,
        summary: 'Met in a London builder-community circle.',
        evidence: 'Shared context around community building and an open-source project interview.',
      },
    ],
  },
  {
    personId: 'person_demo_vivian_qiao',
    name: 'Vivian Qiao',
    tags: ['lawyer', 'ip', 'commercial', 'partner', 'networking-event'],
    notes: 'Independent lawyer focused on commercial and intellectual-property work. Met through a professional networking event. Later continued the conversation over a meal. Trusted partner contact for the fictional demo.',
    updatedAtOffsetMinutes: -40,
    nextFollowUpOffsetMinutes: 5 * 24 * 60,
    identities: [
      {
        identityId: 'identity_demo_vivian_linkedin',
        platform: 'linkedin',
        handle: '',
        url: 'https://example.com/profile/vivian-qiao',
        note: 'Fictional professional profile',
      },
    ],
    interactions: [
      {
        interactionId: 'interaction_demo_vivian_intro',
        happenedAtOffsetMinutes: -260,
        summary: 'Met at a professional networking event.',
        evidence: 'Independent lawyer with a commercial and IP focus who later continued the conversation over a meal.',
      },
    ],
  },
  {
    personId: 'person_demo_ethan_gu',
    name: 'Ethan Gu',
    tags: ['technology', 'industry', 'entrepreneurship', 'us-city', 'career-network', 'innovation-event'],
    notes: 'Technology-industry executive. Met at a fictional innovation event. Shared an entrepreneurship story and career path.',
    updatedAtOffsetMinutes: -50,
    nextFollowUpOffsetMinutes: 7 * 24 * 60,
    identities: [
      {
        identityId: 'identity_demo_ethan_linkedin',
        platform: 'linkedin',
        handle: '',
        url: 'https://example.com/profile/ethan-gu',
        note: 'Fictional professional profile',
      },
    ],
    interactions: [
      {
        interactionId: 'interaction_demo_ethan_intro',
        happenedAtOffsetMinutes: -320,
        summary: 'Met at a fictional innovation event in a US city during summer 2025.',
        evidence: 'Talked about entrepreneurship and career development.',
      },
    ],
  },
  {
    personId: 'person_demo_marco_bellini',
    name: "Marco Bellini",
    tags: ['uk-university', 'teaching', 'data-science', 'europe'],
    notes: 'Lecturer at a UK university. We collaborate on a fictional data-science teaching project. We worked well together on teaching.',
    updatedAtOffsetMinutes: -60,
    identities: [
      {
        identityId: 'identity_demo_marco_linkedin',
        platform: 'linkedin',
        handle: '',
        url: 'https://example.com/profile/marco-bellini',
        note: 'Fictional professional profile',
      },
    ],
    interactions: [
      {
        interactionId: 'interaction_demo_marco_teaching',
        happenedAtOffsetMinutes: -440,
        summary: 'Collaborated on a fictional data-science teaching project.',
        evidence: 'Strong teaching collaboration and practical course delivery.',
      },
    ],
  },
  {
    personId: 'person_demo_oliver_hart',
    name: 'Oliver Hart',
    tags: ['engineering', 'research-industry', 'uk-university-city', 'prototype-engineering'],
    notes: 'Met through a fictional research-industry programme. He works in engineering.',
    updatedAtOffsetMinutes: -70,
    identities: [
      {
        identityId: 'identity_demo_oliver_linkedin',
        platform: 'linkedin',
        handle: '',
        url: 'https://example.com/profile/oliver-hart',
        note: 'Fictional professional profile',
      },
    ],
    interactions: [
      {
        interactionId: 'interaction_demo_oliver_intro',
        happenedAtOffsetMinutes: -520,
        summary: 'Met through a fictional university research-industry programme.',
        evidence: 'Discussed prototype engineering and industry collaboration.',
      },
    ],
  },
  {
    personId: 'person_demo_hannah_vogel',
    name: 'Hannah Vogel',
    tags: ['engineering', 'research-industry', 'uk-university-city', 'university-collaborators'],
    notes: 'Met through the same fictional research-industry programme. She now teaches engineering at a UK university and knows other fictional collaborators.',
    updatedAtOffsetMinutes: -80,
    identities: [],
    interactions: [
      {
        interactionId: 'interaction_demo_hannah_intro',
        happenedAtOffsetMinutes: -540,
        summary: 'Met during a fictional university research-industry programme.',
        evidence: 'Engineering lecturer with shared research-industry context and links back into a university teaching circle.',
      },
    ],
  },
  {
    personId: 'person_demo_martin_ellison',
    name: 'Martin Ellison',
    tags: ['uk-university', 'professor', 'modelling', 'mathematics'],
    notes: 'Professor at a UK university who leads a fictional mathematical-modelling unit.',
    updatedAtOffsetMinutes: -90,
    identities: [
      {
        identityId: 'identity_demo_martin_linkedin',
        platform: 'linkedin',
        handle: '',
        url: 'https://example.com/profile/martin-ellison',
        note: 'Fictional professional profile',
      },
    ],
    interactions: [
      {
        interactionId: 'interaction_demo_martin_course',
        happenedAtOffsetMinutes: -600,
        summary: 'Connected through a university mathematical-modelling teaching context.',
        evidence: 'Leads a fictional mathematical-modelling course.',
      },
    ],
  },
  {
    personId: 'person_demo_patrick_doyle',
    name: 'Patrick Doyle',
    tags: ['uk-university', 'lecturer', 'modelling', 'teaching'],
    notes: 'Lecturer at a UK university. We worked on the same fictional modelling course together.',
    updatedAtOffsetMinutes: -100,
    identities: [],
    interactions: [
      {
        interactionId: 'interaction_demo_patrick_course',
        happenedAtOffsetMinutes: -620,
        summary: 'Worked on the same fictional university course together.',
        evidence: 'Part of the fictional modelling teaching circle with other university collaborators.',
      },
    ],
  },
  {
    personId: 'person_demo_yutong_chen',
    name: 'Yutong Chen',
    tags: ['uk-university', 'lecturer', 'dynamics', 'workshop'],
    notes: 'Lecturer at a UK university. Met during a fictional dynamics workshop. Shared early-career experiences. I want to invite her for a follow-up meal.',
    updatedAtOffsetMinutes: -110,
    nextFollowUpOffsetMinutes: 3 * 24 * 60,
    identities: [],
    interactions: [
      {
        interactionId: 'interaction_demo_yutong_workshop',
        happenedAtOffsetMinutes: -700,
        summary: 'Met during a fictional dynamics workshop.',
        evidence: 'Talked about early-career experiences and a possible follow-up meal.',
      },
    ],
  },
  {
    personId: 'person_demo_helen_foster',
    name: 'Helen Foster',
    tags: ['enterprise', 'innovation', 'uk-university', 'fellowship'],
    notes: 'University enterprise and innovation lead. Organises a fictional early-career fellowship programme, and I am one of the recipients.',
    updatedAtOffsetMinutes: -120,
    nextFollowUpOffsetMinutes: 10 * 24 * 60,
    identities: [],
    interactions: [
      {
        interactionId: 'interaction_demo_helen_intro',
        happenedAtOffsetMinutes: -820,
        summary: 'Met through a fictional early-career fellowship programme.',
        evidence: 'Important enterprise and innovation connector in the fictional university network.',
      },
    ],
  },
  {
    personId: 'person_demo_jonas_keller',
    name: 'Jonas Keller',
    tags: ['uk-university', 'ai', 'community', 'chair'],
    notes: 'Met at a university AI community activity, where he was chairing.',
    updatedAtOffsetMinutes: -130,
    identities: [],
    interactions: [
      {
        interactionId: 'interaction_demo_jonas_intro',
        happenedAtOffsetMinutes: -900,
        summary: 'Met at a university AI community activity.',
        evidence: 'He was chairing the session and sits in the fictional university AI community.',
      },
    ],
  },
]);

export const DEMO_NETWORK_EVENTS = Object.freeze([
  {
    eventId: PRIMARY_DEMO_EVENT_ID,
    title: 'London builder-community organiser follow-up',
    createdAtOffsetMinutes: -70,
    payload: {
      audience: 'builders and community organisers',
      language: 'bilingual',
      tone: 'clear and warm',
      links: ['https://zhouyi-xiaoxiao.github.io/openclaw-foundry-socialos/deck'],
      assets: ['asset_demo_card'],
      details: {
        summary: 'Turned one London organiser conversation into a SocialOS follow-up, draft, and reflection loop.',
        focus: 'hackathons, builder communities, and operator dashboards',
      },
    },
    people: [PRIMARY_DEMO_CONTACT_ID, 'person_demo_ayaan_kareem'],
  },
  {
    eventId: 'event_demo_chengdu_chamber_circle',
    title: 'a Chinese city Chamber cross-border legal follow-up',
    createdAtOffsetMinutes: -260,
    payload: {
      audience: 'cross-border founders and legal operators',
      language: 'bilingual',
      tone: 'professional and personal',
      details: {
        summary: 'Captured the Vivian Qiao relationship thread from a a Chinese city Chamber event into a reusable follow-up context.',
      },
    },
    people: ['person_demo_vivian_qiao'],
  },
  {
    eventId: 'event_demo_sf_ihealth_circle',
    title: 'SF a fictional innovation event industry reflection',
    createdAtOffsetMinutes: -320,
    payload: {
      audience: 'industry operators and alumni',
      language: 'en',
      tone: 'reflective',
      details: {
        summary: 'Remembered the Ethan Gu conversation from a fictional innovation event in a US city and preserved the entrepreneurship narrative.',
      },
    },
    people: ['person_demo_ethan_gu'],
  },
  {
    eventId: 'event_demo_bristol_teaching_circle',
    title: 'a UK university city teaching collaboration circle',
    createdAtOffsetMinutes: -440,
    payload: {
      audience: 'academic collaborators',
      language: 'en',
      tone: 'grounded',
      details: {
        summary: 'Linked Marco Bellini, Martin Ellison, and Patrick Doyle through the a fictional modelling course / data science teaching surface.',
      },
    },
    people: ['person_demo_marco_bellini', 'person_demo_martin_ellison', 'person_demo_patrick_doyle'],
  },
  {
    eventId: 'event_demo_exeter_industry_programme',
    title: 'a UK university city research-industry programme',
    createdAtOffsetMinutes: -520,
    payload: {
      audience: 'research and defence collaborators',
      language: 'en',
      tone: 'practical',
      details: {
        summary: 'Captured Oliver Hart and Hannah Vogel in the same research-industry context.',
      },
    },
    people: ['person_demo_oliver_hart', 'person_demo_hannah_vogel'],
  },
  {
    eventId: 'event_demo_bristol_dynamics_workshop',
    title: 'a UK university city dynamics workshop',
    createdAtOffsetMinutes: -700,
    payload: {
      audience: 'academic peers',
      language: 'en',
      tone: 'light',
      details: {
        summary: 'Captured the Yutong Chen connection from the a university mathematics group staff-kitchen conversation during the dynamics workshop.',
      },
    },
    people: ['person_demo_yutong_chen'],
  },
  {
    eventId: 'event_demo_bristol_enterprise_ai',
    title: 'a UK university city enterprise and AI community touchpoints',
    createdAtOffsetMinutes: -820,
    payload: {
      audience: 'enterprise and AI community builders',
      language: 'en',
      tone: 'operator-first',
      details: {
        summary: 'Connected Helen Foster and Jonas Keller across enterprise and a UK university city AI community surfaces.',
      },
    },
    people: ['person_demo_helen_foster', 'person_demo_jonas_keller'],
  },
]);

export const DEMO_NETWORK_DECK_CLUSTERS = Object.freeze([
  {
    title: 'London builders',
    members: ['Weihao Lin', 'Ayaan Kareem'],
    summary: 'London builder-community organisers and builder-community operators.',
  },
  {
    title: 'China and legal bridge',
    members: ['Vivian Qiao'],
    summary: 'Cross-border and intellectual-property counsel from a Chinese city.',
  },
  {
    title: 'Industry node',
    members: ['Ethan Gu'],
    summary: 'a technology company leadership and a northern Chinese city University alumni connection from a US city.',
  },
  {
    title: 'a UK university city teaching',
    members: ["Marco Bellini", 'Martin Ellison', 'Patrick Doyle'],
    summary: 'Teaching and modelling collaborators across a UK university city courses.',
  },
  {
    title: 'Research and enterprise',
    members: ['Oliver Hart', 'Hannah Vogel', 'Yutong Chen', 'Helen Foster', 'Jonas Keller'],
    summary: 'Research-industry, workshop, enterprise, and a UK university city AI community links.',
  },
]);
