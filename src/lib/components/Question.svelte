<script lang="ts">
    import type { ClientQuestion } from '$lib/model/question';
    import { handleSubmitAnswer } from '$lib/utils/handleSubmitAnswer';

    interface Props {
        question: ClientQuestion;
    }

    let { question }: Props = $props();

    let selectedChoiceId: number | null = $state(null);
    let isSubmitting = $state(false);
    let errorMsg: string | null = $state(null);

    // Results from the server
    let isCorrect: boolean | null = $state(null);
    let explanation: string | null = $state(null);

    async function handleSubmit(e: Event) {
        e.preventDefault();
        if (!selectedChoiceId) {
            errorMsg = 'Please select an answer first.';
            return;
        }

        isSubmitting = true;
        errorMsg = null;

        const result = await handleSubmitAnswer(selectedChoiceId);

        if (!result.success) {
            errorMsg = result.error || 'An unexpected error occurred.';
        } else {
            isCorrect = result.isCorrect!;
            explanation = result.explanation!;
        }

        isSubmitting = false;
    }
</script>

<article class="bg-purple-200">
    <header>
        <h2>{question.title}</h2>
        <span>
            {question.difficulty.title}
        </span>
    </header>

    <p>Success rate: {question.correct_attempts / question.total_attempts}%</p>

    <p>{question.description}</p>

    {#if question.code_snippet}
        <pre><code>{question.code_snippet}</code></pre>
    {/if}

    <form onsubmit={handleSubmit}>
        {#if question.choices}
            {#each question.choices as choice}
                <!-- todo: fix dynamic class -->
                <label
                    class:correct={isCorrect === true && selectedChoiceId === choice.id}
                    class:incorrect={isCorrect === false && selectedChoiceId === choice.id}
                >
                    <input
                        type="radio"
                        name="choice_{question.id}"
                        value={choice.id}
                        bind:group={selectedChoiceId}
                        disabled={isCorrect !== null}
                    />
                    <span>{choice.choice_text}</span>
                </label>
            {/each}
        {/if}

        {#if errorMsg}
            <p class="bg-red-500">{errorMsg}</p>
        {/if}

        {#if isCorrect !== true}
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Checking...' : 'Submit Answer'}
            </button>
        {/if}
    </form>

    {#if explanation}
        <!-- todo: fix dynamic class -->
        <div class:success={isCorrect} class:failure={!isCorrect}>
            <h3>{isCorrect ? '🎉 Correct!' : '❌ Incorrect'}</h3>
            <p>{explanation}</p>
        </div>
    {/if}
</article>
