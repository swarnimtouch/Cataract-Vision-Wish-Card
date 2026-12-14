// Icons are path-only (24x24 line icons) so the same data renders in React SVG
// and on the poster canvas via Path2D.
export const EYE = [
  'M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z',
  'M8.8 12a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0-6.4 0',
];

export const CHECK = ['M5 12.5l4.2 4.2L19 7'];

export const WISHES = [
  {
    id: 'phone',
    label: 'Use mobile phone clearly',
    card: ['Use mobile', 'phone clearly'],
    color: '#F26B5B',
    tint: '#FDE4DF',
    icon: [
      'M9.5 2.5h5A2.5 2.5 0 0 1 17 5v14a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 19V5a2.5 2.5 0 0 1 2.5-2.5z',
      'M11 18.5h2',
    ],
  },
  {
    id: 'tv',
    label: 'Watch TV comfortably',
    card: ['Watch TV', 'comfortably'],
    color: '#1E8C86',
    tint: '#D8F1EB',
    icon: [
      'M4.5 5h15a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z',
      'M8 21h8M12 17.5V21',
      'M10.5 8.8l4 2.45-4 2.45z',
    ],
  },
  {
    id: 'car',
    label: 'See car dashboard better',
    card: ['See car', 'dashboard better'],
    color: '#3E78B2',
    tint: '#DDE8F5',
    icon: [
      'M3.5 17a8.5 8.5 0 1 1 17 0',
      'M12 17l4-5',
      'M10.7 17a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0',
      'M6.3 12.4l1 .7M12 8.5v1.2M17.7 12.4l-1 .7',
    ],
  },
  {
    id: 'medicine',
    label: 'Read medicine labels',
    card: ['Read medicine', 'labels'],
    color: '#D2496B',
    tint: '#FADCE4',
    icon: [
      'M7.5 2.5h9a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z',
      'M7.5 6.5h9v13a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2z',
      'M12 11v5M9.5 13.5h5',
    ],
  },
  {
    id: 'cook',
    label: 'Cook with confidence',
    card: ['Cook with', 'confidence'],
    color: '#D9822B',
    tint: '#FBE8D3',
    icon: [
      'M4 11h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z',
      'M2 11h20',
      'M9 7.5c0-1.5 1-1.5 1-3.5M13.5 7.5c0-1.5 1-1.5 1-3.5',
    ],
  },
  {
    id: 'family',
    label: 'Enjoy family faces clearly',
    card: ['Enjoy family', 'faces clearly'],
    color: '#7D57C1',
    tint: '#EAE1F7',
    icon: [
      'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
      'M14 9.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
      'M2.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6',
      'M14.5 14.4c.6-.3 1.3-.4 2-.4 2.8 0 5 2.4 5 5.5',
    ],
  },
  {
    id: 'laptop',
    label: "Use laptop / arm's-length vision better",
    card: ['Use laptop /', "arm's-length vision"],
    color: '#2E9468',
    tint: '#DAF0E3',
    icon: [
      'M6 5h12a1.5 1.5 0 0 1 1.5 1.5v9h-15v-9A1.5 1.5 0 0 1 6 5z',
      'M4.5 15.5L2.5 19.5h19l-2-4',
    ],
  },
  {
    id: 'read',
    label: 'Read books & newspapers',
    card: ['Read books &', 'newspapers'],
    color: '#B0602A',
    tint: '#F6E6D9',
    icon: [
      'M12 6.5C10 5 7 4.6 3 5v13c4-.4 7 0 9 1.5',
      'M12 6.5C14 5 17 4.6 21 5v13c-4-.4-7 0-9 1.5',
      'M12 6.5v13',
      'M6 9h3M6 12h3M15 9h3M15 12h3',
    ],
  },
  {
    id: 'colours',
    label: 'See true, bright colours',
    card: ['See true,', 'bright colours'],
    color: '#D99A0B',
    tint: '#FCF0CD',
    icon: [
      'M12 3a9 9 0 0 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z',
      'M6.8 11.5a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0',
      'M9.8 7.3a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0',
      'M14.6 8.3a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0-2.4 0',
    ],
  },
  {
    id: 'night',
    label: 'Drive safely at night',
    card: ['Drive safely', 'at night'],
    color: '#4B4FA6',
    tint: '#E2E3F6',
    icon: [
      'M19.5 14.5A8 8 0 1 1 9.5 4.5a6.3 6.3 0 0 0 10 10z',
      'M17 3.5v3M15.5 5h3',
    ],
  },
  {
    id: 'stairs',
    label: 'Walk & climb stairs confidently',
    card: ['Walk & climb', 'stairs safely'],
    color: '#0E8AA3',
    tint: '#D5EEF3',
    icon: [
      'M3 20h4.5v-4H12v-4h4.5V8H21',
      'M4.5 11.5l6-6M7 5.5h3.5V9',
    ],
  },
  {
    id: 'hobbies',
    label: 'Enjoy hobbies like sewing',
    card: ['Enjoy hobbies', 'like sewing'],
    color: '#5E8C2A',
    tint: '#E6F0D6',
    icon: [
      'M20 4L7.5 16.5',
      'M17.6 4.4a1.7 1.7 0 0 1 2 2',
      'M18 6C11 6.5 4 9.5 4.5 14.5S11 20.5 15 18',
    ],
  },
];
