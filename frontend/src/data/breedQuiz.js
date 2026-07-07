export const quizQuestions = [
  {
    id: 'home',
    question: 'What best describes your home?',
    options: [
      { label: 'Flat or apartment', tags: ['small', 'low-energy'] },
      { label: 'House with a small garden', tags: ['medium'] },
      { label: 'House with a large garden', tags: ['large', 'high-energy'] },
    ],
  },
  {
    id: 'activity',
    question: 'How active is your lifestyle?',
    options: [
      { label: 'Relaxed \u2013 short daily walks', tags: ['low-energy'] },
      { label: 'Moderate \u2013 a good daily walk', tags: ['medium'] },
      { label: 'Very active \u2013 running and hiking', tags: ['high-energy'] },
    ],
  },
  {
    id: 'experience',
    question: 'How much dog experience do you have?',
    options: [
      { label: 'First-time owner', tags: ['easy'] },
      { label: 'Some experience', tags: ['medium'] },
      { label: 'Very experienced', tags: ['any'] },
    ],
  },
  {
    id: 'shedding',
    question: 'How do you feel about shedding and grooming?',
    options: [
      { label: 'I prefer low-shedding, low-maintenance', tags: ['low-shed'] },
      { label: 'I don\u2019t mind regular grooming', tags: ['any'] },
      { label: 'Shedding is not a concern', tags: ['any'] },
    ],
  },
  {
    id: 'size',
    question: 'What size dog do you prefer?',
    options: [
      { label: 'Small', tags: ['small'] },
      { label: 'Medium', tags: ['medium'] },
      { label: 'Large', tags: ['large'] },
    ],
  },
];

export const breeds = [
  { name: 'French Bulldog', emoji: '🐶', tags: ['small', 'low-energy', 'easy', 'low-shed'], summary: 'Affectionate, adaptable, and great for flats and first-time owners.' },
  { name: 'Cavalier King Charles Spaniel', emoji: '🐕', tags: ['small', 'low-energy', 'easy', 'medium'], summary: 'Gentle, friendly lap dog that suits calmer households.' },
  { name: 'Labrador Retriever', emoji: '🦮', tags: ['large', 'high-energy', 'easy', 'medium'], summary: 'Friendly, trainable family favourite that loves activity.' },
  { name: 'Border Collie', emoji: '🐕\u200d🦺', tags: ['medium', 'high-energy', 'any'], summary: 'Highly intelligent and energetic \u2013 best for active, experienced owners.' },
  { name: 'Poodle (Miniature)', emoji: '🐩', tags: ['small', 'medium', 'easy', 'low-shed'], summary: 'Smart, low-shedding, and a great choice for allergy-conscious homes.' },
  { name: 'Golden Retriever', emoji: '🐕', tags: ['large', 'medium', 'easy'], summary: 'Loyal, gentle, and wonderful with children and families.' },
  { name: 'Greyhound', emoji: '🐕', tags: ['large', 'low-energy', 'medium', 'low-shed'], summary: 'Surprisingly calm indoors and happy with short bursts of exercise.' },
  { name: 'Jack Russell Terrier', emoji: '🐶', tags: ['small', 'high-energy', 'medium'], summary: 'Bold, lively, and full of personality for active owners.' },
];
