<!-- TODO FIX -->

<script lang="ts">
    import type { AdminQuestion } from '$lib/server/db/types';

    interface Props {
        qst?: AdminQuestion;
    }

    let { qst }: Props = $props();

    // Svelte 5 state for the quiz
    let question = $state('');
    let options = $state({
        a: '',
        b: '',
        c: '',
        d: '',
        e: ''
    });
    let correctAnswer = $state('a');

    function handleSave() {
        const payload = {
            question,
            options,
            correct: correctAnswer
        };
        console.log('Saving Quiz Question:', payload);
        alert('Quiz Question Saved!');
    }

    function resetForm() {
        question = '';
        options = { a: '', b: '', c: '', d: '', e: '' };
        correctAnswer = 'a';
    }
</script>

{#if qst}
    <p>current question: {qst.title}</p>
{/if}

<div class="space-y-6">
    <div class="flex flex-col gap-2">
        <label for="q" class="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Question Text
        </label>
        <textarea
            id="q"
            bind:value={question}
            placeholder="Enter your quiz question here..."
            class="min-h-[100px] w-full rounded-lg border border-zinc-200 p-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
        ></textarea>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        {#each Object.keys(options) as letter}
            <div class="flex flex-col gap-2">
                <div class="flex items-center justify-between">
                    <label for={letter} class="text-xs font-bold text-zinc-500 uppercase">
                        Option {letter}
                    </label>
                    <label class="flex items-center gap-1 text-xs text-zinc-400">
                        <input
                            type="radio"
                            name="correct"
                            value={letter}
                            bind:group={correctAnswer}
                            class="accent-orange-500"
                        />
                        Correct?
                    </label>
                </div>
                <input
                    id={letter}
                    type="text"
                    bind:value={options[letter as keyof typeof options]}
                    placeholder="Enter answer for {letter}..."
                    class="w-full rounded-lg border border-zinc-200 p-2.5 text-sm transition-all focus:border-orange-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900"
                    class:border-orange-500={correctAnswer === letter}
                />
            </div>
        {/each}
    </div>

    <div
        class="flex items-center justify-end gap-3 border-t border-zinc-100 pt-6 dark:border-zinc-800"
    >
        <button
            onclick={resetForm}
            class="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
            Reset
        </button>
        <button
            onclick={handleSave}
            class="rounded-lg bg-orange-600 px-6 py-2 text-sm font-bold text-white transition-transform hover:bg-orange-700 active:scale-95"
        >
            Save Question
        </button>
    </div>
</div>
