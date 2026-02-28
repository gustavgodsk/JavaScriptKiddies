enum Difficulty {
    Easy = 'Easy',
    Medium = 'Medium',
    Hard = 'Hard'
}

interface Question {
    id: number;
    title: string;
    description: string;
    code_snippet: string;
    language: string;
    difficulty: Difficulty;
    total_attempts: number;
    correct_attempts: number;
}
