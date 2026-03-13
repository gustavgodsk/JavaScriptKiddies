<script lang="ts">
    import type { ClientQuestion } from '$lib/server/db/types';
    import { handleSubmitAnswer } from '$lib/utils/handleSubmitAnswer';
    import CodeSnippet from './CodeSnippet.svelte';
    import { getQuizManager } from '$lib/stores/quizManager.svelte';
    import Pre from './Pre.svelte';
    import { Check, X } from '@lucide/svelte';

    interface Props {
        question: ClientQuestion;
    }

    let { question }: Props = $props();
    const quizManager = getQuizManager();

    let selectedChoiceId: number | null = $state(null);
    let isSubmitting = $state(false);
    let errorMsg: string | null = $state(null);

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
            quizManager.recordAnswer(isCorrect);
        }

        isSubmitting = false;
    }

    let labelStyles = $derived(isCorrect ? 'text-success' : 'text-incorrect');
</script>

<article class="">
    <header>
        <h2>{question.title}</h2>
        <span>
            {question.difficulty?.title}
        </span>
    </header>

    <p>
        Success rate: {question.totalAttempts > 0
            ? ((question.correctAttempts / question.totalAttempts) * 100).toFixed(1)
            : '0'}%
    </p>

    <p>{question.description}</p>

    {#if question.codeSnippet && question.language}
        <CodeSnippet code={question.codeSnippet} language={question.language} />
    {/if}

    <form onsubmit={handleSubmit}>
        {#if question.choices}
            {#each question.choices as choice}
                <label class="flex flex-col {labelStyles}">
                    <input
                        type="radio"
                        name="choice_{question.id}"
                        value={choice.id}
                        bind:group={selectedChoiceId}
                        disabled={isCorrect !== null}
                    />
                    <span>{choice.choiceText}</span>
                </label>
            {/each}
        {/if}

        {#if errorMsg}
            <p class="text-desctuctive-foreground bg-destructive">{errorMsg}</p>
        {/if}

        {#if isCorrect !== true}
            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Checking...' : 'Submit Answer'}
            </button>
        {/if}
    </form>

    {#if explanation}
        <div class:success={isCorrect} class:failure={!isCorrect}>
            <h3 class="flex flex-row items-center">
                {#if isCorrect}
                    <Check />
                    Correct!
                {:else}
                    <X />
                    Incorrect
                {/if}
            </h3>
            <p>{explanation}</p>
        </div>
    {/if}

    <Pre obj={question}></Pre>
</article>
