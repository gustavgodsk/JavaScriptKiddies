export interface AnswerResponse {
    success: boolean;
    isCorrect?: boolean;
    explanation?: string;
    error?: string;
}

export async function handleSubmitAnswer(choiceId: number): Promise<AnswerResponse> {
    try {
        const response = await fetch('/api/submit-answer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ choiceId })
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.error || 'Something went wrong on the server.'
            };
        }

        return {
            success: true,
            isCorrect: data.isCorrect,
            explanation: data.explanation
        };
    } catch (err) {
        return {
            success: false,
            error: 'Failed to communicate with the server. Please check your connection.'
        };
    }
}
