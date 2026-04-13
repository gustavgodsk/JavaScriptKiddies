<script lang="ts">
    import { Button } from '$lib/components/ui/button';
    import type {
        AdminChoiceInput,
        AdminQuestion,
        AdminQuestionInput,
        Difficulty,
        Language
    } from '$lib/server/db/types';

    interface Props {
        languages: Language[];
        difficulties: Difficulty[];
        initialValue?: AdminQuestion | null;
        onSubmit?: (value: AdminQuestionInput) => void;
        onCancelEdit?: () => void;
    }

    const defaultChoices: AdminChoiceInput[] = [
        { choiceText: '', isCorrect: true },
        { choiceText: '', isCorrect: false }
    ];

    let { languages, difficulties, initialValue = null, onSubmit, onCancelEdit }: Props = $props();
    let currentEditId = $state<number | null>(null);

    let id = $state<number | undefined>(undefined);
    let title = $state('');
    let description = $state('');
    let slug = $state('');
    let codeSnippet = $state('');
    let explanation = $state('');
    let languageId = $state('');
    let difficultyId = $state('');
    let choices = $state<AdminChoiceInput[]>([...defaultChoices]);
    let clientError = $state<string | null>(null);

    function setCorrectChoice(index: number) {
        choices = choices.map((choice, choiceIndex) => ({
            ...choice,
            isCorrect: choiceIndex === index
        }));
    }

    function addChoice() {
        choices = [...choices, { choiceText: '', isCorrect: false }];
    }

    function removeChoice(index: number) {
        if (choices.length <= 2) return;
        const removedCorrect = choices[index]?.isCorrect;
        const filtered = choices.filter((_, choiceIndex) => choiceIndex !== index);
        choices = removedCorrect ? filtered.map((choice, choiceIndex) => ({ ...choice, isCorrect: choiceIndex === 0 })) : filtered;
    }

    function emitSubmit() {
        clientError = null;
        const preparedChoices = choices
            .map((choice) => ({
                ...choice,
                choiceText: choice.choiceText.trim()
            }))
            .filter((choice) => choice.choiceText.length > 0);

        const correctCount = preparedChoices.filter((choice) => choice.isCorrect).length;
        if (preparedChoices.length < 2) {
            clientError = 'Add at least two non-empty choices.';
            return;
        }
        if (correctCount !== 1) {
            clientError = 'Select exactly one correct answer.';
            return;
        }
        if (!languageId || !difficultyId) {
            clientError = 'Language and difficulty are required.';
            return;
        }

        onSubmit?.({
            id,
            title: title.trim(),
            description: description.trim(),
            slug: slug.trim(),
            codeSnippet: codeSnippet.trim() || null,
            explanation: explanation.trim() || null,
            languageId,
            difficultyId,
            choices: preparedChoices
        });
    }

    $effect(() => {
        const nextId = initialValue?.id ?? null;
        if (nextId === currentEditId) return;
        currentEditId = nextId;

        if (!initialValue) {
            id = undefined;
            title = '';
            description = '';
            slug = '';
            codeSnippet = '';
            explanation = '';
            languageId = languages[0]?.id ?? '';
            difficultyId = difficulties[0]?.id ?? '';
            choices = [...defaultChoices];
            clientError = null;
            return;
        }

        id = initialValue.id;
        title = initialValue.title;
        description = initialValue.description;
        slug = initialValue.slug;
        codeSnippet = initialValue.codeSnippet ?? '';
        explanation = initialValue.explanation ?? '';
        languageId = initialValue.languageId;
        difficultyId = initialValue.difficultyId;
        choices = initialValue.choices.map((choice) => ({
            id: choice.id,
            choiceText: choice.choiceText,
            isCorrect: choice.isCorrect
        }));
        clientError = null;
    });

    $effect(() => {
        if (!languageId && languages[0]?.id) {
            languageId = languages[0].id;
        }
        if (!difficultyId && difficulties[0]?.id) {
            difficultyId = difficulties[0].id;
        }
    });
</script>

<div class="space-y-6">
    <div class="grid gap-4 md:grid-cols-2">
        <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
            Question title
            <input type="text" bind:value={title} class="rounded-md border px-3 py-2 text-sm" />
        </label>
        <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
            Slug
            <input type="text" bind:value={slug} class="rounded-md border px-3 py-2 text-sm" />
        </label>
    </div>

    <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
        Description
        <textarea bind:value={description} rows={3} class="rounded-md border px-3 py-2 text-sm"></textarea>
    </label>

    <div class="grid gap-4 md:grid-cols-2">
        <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
            Language
            <select bind:value={languageId} class="rounded-md border px-3 py-2 text-sm">
                {#each languages as language (language.id)}
                    <option value={language.id}>{language.title}</option>
                {/each}
            </select>
        </label>
        <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
            Difficulty
            <select bind:value={difficultyId} class="rounded-md border px-3 py-2 text-sm">
                {#each difficulties as difficulty (difficulty.id)}
                    <option value={difficulty.id}>{difficulty.title}</option>
                {/each}
            </select>
        </label>
    </div>

    <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
        Code snippet
        <textarea bind:value={codeSnippet} rows={4} class="rounded-md border px-3 py-2 font-mono text-xs"></textarea>
    </label>

    <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
        Explanation
        <textarea bind:value={explanation} rows={3} class="rounded-md border px-3 py-2 text-sm"></textarea>
    </label>

    <div class="space-y-3">
        <div class="flex items-center justify-between">
            <p class="text-xs font-semibold tracking-wide text-zinc-500 uppercase">Choices</p>
            <Button size="sm" variant="outline" onclick={addChoice}>Add choice</Button>
        </div>
        {#each choices as choice, index (choice.id ?? `new-${index}`)}
            <div class="grid gap-2 rounded-md border p-3 md:grid-cols-[1fr_auto_auto]">
                <input
                    type="text"
                    bind:value={choice.choiceText}
                    placeholder={`Choice ${index + 1}`}
                    class="rounded-md border px-3 py-2 text-sm"
                />
                <Button
                    size="sm"
                    variant={choice.isCorrect ? 'secondary' : 'outline'}
                    onclick={() => setCorrectChoice(index)}
                >
                    {choice.isCorrect ? 'Correct answer' : 'Mark correct'}
                </Button>
                <Button size="sm" variant="destructive" disabled={choices.length <= 2} onclick={() => removeChoice(index)}>
                    Remove
                </Button>
            </div>
        {/each}
    </div>

    {#if clientError}
        <p class="text-sm font-semibold text-red-600">{clientError}</p>
    {/if}

    <div class="flex flex-wrap items-center gap-2 border-t pt-4">
        <Button onclick={emitSubmit}>{initialValue ? 'Save question' : 'Add question'}</Button>
        {#if initialValue}
            <Button variant="outline" onclick={onCancelEdit}>Cancel edit</Button>
        {/if}
    </div>
</div>
