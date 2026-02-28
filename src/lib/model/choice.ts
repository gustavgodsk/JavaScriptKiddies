export interface Choice {
    id: number;
    question_id: number;
    choice_text: string;
    is_correct: boolean;
}

export type ClientChoice = Omit<Choice, 'is_correct'>;
