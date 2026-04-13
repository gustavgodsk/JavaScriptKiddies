<script lang="ts">
    import { invalidateAll } from '$app/navigation';
    import AdmQuestionList from '$lib/components/admin/AdmQuestionList.svelte';
    import QuestionForm from '$lib/components/admin/QuestionForm.svelte';
    import * as Card from '$lib/components/ui/card';
    import type { AdminQuestion, AdminQuestionInput } from '$lib/server/db/types';
    import { createMutation } from '$lib/utils/api.svelte';
    import type { LayoutData } from '../$types.js';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();

    const saveQuestion = createMutation<{ question: AdminQuestionInput }, { question: AdminQuestion }>(
        '/api/admin/question/save',
        'POST'
    );
    const deleteQuestion = createMutation<{ id: number }, { question: number }>(
        '/api/admin/question/delete',
        'POST'
    );

    let editingQuestion = $state<AdminQuestion | null>(null);
    let deletingId = $state<number | null>(null);
    let showSuccess = $state(false);

    async function handleSaveQuestion(question: AdminQuestionInput) {
        const result = await saveQuestion.mutate({ question });
        if (!result) return;
        editingQuestion = null;
        showSuccess = true;
        await invalidateAll();
        setTimeout(() => {
            showSuccess = false;
        }, 2000);
    }

    async function handleDeleteQuestion(id: number) {
        deletingId = id;
        const result = await deleteQuestion.mutate({ id });
        deletingId = null;
        if (!result) return;
        if (editingQuestion?.id === id) {
            editingQuestion = null;
        }
        await invalidateAll();
    }

    function clearEditingQuestion() {
        editingQuestion = null;
    }
</script>

<div class="grid max-w-6xl gap-6 p-4">
    <Card.Root>
        <Card.Header>
            <Card.Title>{editingQuestion ? 'Edit question' : 'Add question'}</Card.Title>
            <Card.Description>Create and update questions with typed choice payloads.</Card.Description>
        </Card.Header>
        <Card.Content>
            <QuestionForm
                languages={data.languages}
                difficulties={data.difficulties}
                initialValue={editingQuestion}
                onSubmit={handleSaveQuestion}
                onCancelEdit={clearEditingQuestion}
            />
            <div class="mt-3 h-5">
                {#if saveQuestion.isLoading}
                    <p class="text-xs font-semibold tracking-wide text-zinc-500 uppercase">Saving…</p>
                {:else if saveQuestion.error}
                    <p class="text-xs font-semibold text-red-600">{saveQuestion.error}</p>
                {:else if deleteQuestion.error}
                    <p class="text-xs font-semibold text-red-600">{deleteQuestion.error}</p>
                {:else if showSuccess}
                    <p class="text-xs font-semibold text-green-600">Saved.</p>
                {/if}
            </div>
        </Card.Content>
    </Card.Root>

    <Card.Root>
        <Card.Header>
            <Card.Title>Existing questions</Card.Title>
        </Card.Header>
        <Card.Content>
            <AdmQuestionList
                questions={data.questions}
                editingId={editingQuestion?.id ?? null}
                deletingId={deletingId}
                onEdit={(question) => (editingQuestion = question)}
                onDelete={handleDeleteQuestion}
            />
        </Card.Content>
    </Card.Root>
</div>
