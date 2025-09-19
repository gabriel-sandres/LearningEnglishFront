export interface Question {
  id?: string;
  title: string;
  cefr: string;
  type: 'multiple-choice' | 'fill-in-the-blank' | 'true-false';
  theme: string;
  optionA: string;
  optionB: string;
  optionC: string;
  response: string;
}

export interface QuestionResponse {
  questionId: string;
  selectedAnswer: 'A' | 'B' | 'C';
  isCorrect: boolean;
  timeSpent?: number;
}


