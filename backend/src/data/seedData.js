module.exports = {
  users: [
    {
      firstName: 'Tanvi',
      lastName: 'Kulkarni',
      email: 'tanvi@culturax.io',
      password: 'Password123!',
      role: 'admin',
    },
    {
      firstName: 'Arjun',
      lastName: 'Mehta',
      email: 'arjun@culturax.io',
      password: 'Password123!',
      role: 'user',
    },
  ],
  quizzes: [
    {
      title: 'UNESCO India Trail',
      description: 'Test your knowledge of India’s UNESCO World Heritage Sites.',
      category: 'Heritage',
      difficulty: 'medium',
      duration: 8,
      tags: ['unesco', 'india'],
    },
    {
      title: 'NEP 2020 Essentials',
      description: 'Align AR storytelling with NEP learning outcomes.',
      category: 'Education',
      difficulty: 'hard',
      duration: 10,
      tags: ['nep'],
    },
  ],
  questions: [
    {
      prompt: 'Which UNESCO site uses stepwell-style cooling?',
      correctOption: 'A',
      options: [
        { label: 'A', value: 'a', text: 'Rani ki Vav' },
        { label: 'B', value: 'b', text: 'Hampi' },
        { label: 'C', value: 'c', text: 'Ajanta' },
        { label: 'D', value: 'd', text: 'Fatehpur Sikri' },
      ],
      quizIndex: 0,
    },
    {
      prompt: 'Which NEP pillar drives experiential AR learning?',
      correctOption: 'B',
      options: [
        { label: 'A', value: 'a', text: 'Equity & Inclusion' },
        { label: 'B', value: 'b', text: 'Holistic Development' },
        { label: 'C', value: 'c', text: 'Teacher Training' },
        { label: 'D', value: 'd', text: 'Assessment Reforms' },
      ],
      quizIndex: 1,
    },
  ],
  feedback: [
    {
      name: 'Tourism Board',
      email: 'feedback@tourism.gov',
      message: 'Need kiosk mode for the Ajanta pilot.',
      sentiment: 'idea',
    },
  ],
};


