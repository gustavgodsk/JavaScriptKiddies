import { getContext, setContext } from 'svelte';
import type { ClientQuestion } from '$lib/server/db/types';
import { triggerFireworksBurst } from './fireworks.svelte';

export interface QuizManager {
    readonly currentIndex: number;
    readonly activeQuestion: ClientQuestion;
    readonly isFinished: boolean;
    readonly correctCount: number;
    nextQuestion(): void;
    recordAnswer(isCorrect: boolean): void;
}

const key: symbol = Symbol('quizManager');

export function createQuizManager(getQuestions: () => ClientQuestion[]): QuizManager {
    let currentIndex = $state(0);
    let correctCount = $state(0);

    const manager: QuizManager = {
        get currentIndex() {
            return currentIndex;
        },

        get activeQuestion() {
            return getQuestions()[currentIndex];
        },
        get isFinished() {
            return currentIndex >= getQuestions().length;
        },
        get correctCount() {
            return correctCount;
        },

        nextQuestion() {
            currentIndex++;
            if (currentIndex >= getQuestions().length) {
                triggerFireworksBurst();
            }
        },
        recordAnswer(isCorrect: boolean) {
            if (isCorrect) correctCount++;
        }
    };

    return setContext(key, manager);
}

export function getQuizManager(): QuizManager {
    return getContext<QuizManager>(key);
}
