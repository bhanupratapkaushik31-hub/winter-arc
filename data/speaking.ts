import { SpeakingExercise } from '@/types';

export const SPEAKING_EXERCISES: SpeakingExercise[] = [
  {
    id: 'speak-en-1',
    language: 'English',
    dayNumber: 1,
    title: 'Two-Minute Professional Self-Introduction',
    prompt: 'Deliver a structured 2-minute elevator pitch introducing who you are, your academic journey in Computer Science, your core strengths in C++ and Problem Solving, and what your Winter Arc mission is aiming to achieve.',
    durationSeconds: 120,
    guidelines: [
      'Begin with your name, degree, and specialization with clear vocal projection.',
      'Highlight 2 core technical competencies (e.g., algorithms, object-oriented software engineering).',
      'Explain your 92-day commitment to technical rigor and leadership.',
      'Conclude with your future aspiration (e.g., building distributed systems or frontier engineering).'
    ],
    completed: false
  },
  {
    id: 'speak-hi-1',
    language: 'Hindi',
    dayNumber: 1,
    title: 'संकल्प और अनुशासन (Articulate Your Winter Arc Resolution)',
    prompt: 'हिंदी में 2-3 मिनट तक बिना रुके यह स्पष्ट करें कि आपने "Winter Arc" क्यों चुना है, अनुशासन और प्रेरणा (Discipline vs Motivation) में क्या अंतर है, और आने वाले 92 दिनों में आप अपने व्यक्तित्व में क्या परिवर्तन लाना चाहते हैं।',
    durationSeconds: 150,
    guidelines: [
      'शुद्ध और गरिमापूर्ण शब्दावली का उपयोग करें (उदा. संकल्प, निरंतरता, आत्मसंयम)।',
      'अपनी गति को नियंत्रित रखें—न बहुत तेज़, न बहुत धीमे।',
      'स्पष्ट उच्चारण (Articulate diction) पर ध्यान केंद्रित करें।'
    ],
    completed: false
  },
  {
    id: 'speak-es-1',
    language: 'Spanish',
    dayNumber: 1,
    title: 'Presentación Personal y Saludos (SPA602 Unidad 1)',
    prompt: 'Preséntate en español: di tu nombre, tu edad, de dónde eres, qué estudias en la universidad y cómo es tu personalidad usando verbos "ser" y "estar" y adjetivos descriptivos.',
    durationSeconds: 90,
    guidelines: [
      'Usa: "¡Hola! Me llamo..., soy estudiante de ingeniería informática."',
      'Usa: "Tengo ... años y soy una persona trabajadora, disciplinada y curiosa."',
      'Usa: "Estoy muy motivado para aprender español este semestre."'
    ],
    completed: false
  }
];
