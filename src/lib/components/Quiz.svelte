<script lang="ts">
    import Question from '$lib/components/Question.svelte';
    import type { ClientQuestion } from '$lib/server/db/types';
    import { getQuizManager } from '$lib/stores/quizManager.svelte';

    interface Props {
        questions: ClientQuestion[];
    }

    let { questions }: Props = $props();

    const quizManager = getQuizManager();
</script>

<main>
    {#if quizManager.isFinished}
        <div class="results">
            <h1>Quiz Complete! 🎉</h1>
            <p>You got {quizManager.correctCount} out of {questions.length} correct.</p>
        </div>
    {:else}
        <header class="stats">
            <span>Question: {quizManager.currentIndex + 1} / {questions.length}</span>
            <span>Score: {quizManager.correctCount}</span>
        </header>

        {#key quizManager.activeQuestion.id}
            <Question question={quizManager.activeQuestion} />
        {/key}

        <button onclick={quizManager.nextQuestion} class="next-btn">
            {quizManager.currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
        </button>
    {/if}
</main>
