<script lang="ts">
    import { invalidateAll } from '$app/navigation';
    import QuizForm from '$lib/components/admin/QuizForm.svelte';
    import QuizList from '$lib/components/admin/QuizList.svelte';
    import * as Card from '$lib/components/ui/card';
    import type { AdminQuizInput, AdminQuizzes } from '$lib/server/db/types';
    import { createMutation } from '$lib/utils/api.svelte';
    import type { LayoutData } from '../$types';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();

    const saveQuiz = createMutation<{ quiz: AdminQuizInput }, { quiz: AdminQuizzes }>(
        '/api/admin/quiz/save',
        'POST'
    );
    const deleteQuiz = createMutation<{ id: number }, { quiz: number }>('/api/admin/quiz/delete', 'POST');

    let editingQuiz = $state<AdminQuizzes | null>(null);
    let deletingId = $state<number | null>(null);
    let showSuccess = $state(false);

    async function handleSaveQuiz(quiz: AdminQuizInput) {
        const result = await saveQuiz.mutate({ quiz });
        if (!result) return;
        editingQuiz = null;
        showSuccess = true;
        await invalidateAll();
        setTimeout(() => {
            showSuccess = false;
        }, 2000);
    }

    async function handleDeleteQuiz(id: number) {
        deletingId = id;
        const result = await deleteQuiz.mutate({ id });
        deletingId = null;
        if (!result) return;
        if (editingQuiz?.id === id) {
            editingQuiz = null;
        }
        await invalidateAll();
    }

    function clearEditingQuiz() {
        editingQuiz = null;
    }
</script>

<div class="grid max-w-6xl gap-6 p-4">
    <Card.Root>
        <Card.Header>
            <Card.Title>{editingQuiz ? 'Edit quiz' : 'Add quiz'}</Card.Title>
            <Card.Description>Manage quiz metadata and linked questions.</Card.Description>
        </Card.Header>
        <Card.Content>
            <QuizForm
                languages={data.languages}
                difficulties={data.difficulties}
                questions={data.questions}
                initialValue={editingQuiz}
                onSubmit={handleSaveQuiz}
                onCancelEdit={clearEditingQuiz}
            />
            <div class="mt-3 h-5">
                {#if saveQuiz.isLoading}
                    <p class="text-xs font-semibold tracking-wide text-zinc-500 uppercase">Saving…</p>
                {:else if saveQuiz.error}
                    <p class="text-xs font-semibold text-red-600">{saveQuiz.error}</p>
                {:else if deleteQuiz.error}
                    <p class="text-xs font-semibold text-red-600">{deleteQuiz.error}</p>
                {:else if showSuccess}
                    <p class="text-xs font-semibold text-green-600">Saved.</p>
                {/if}
            </div>
        </Card.Content>
    </Card.Root>

    <Card.Root>
        <Card.Header>
            <Card.Title>Existing quizzes</Card.Title>
        </Card.Header>
        <Card.Content>
            <QuizList
                quizzes={data.quizzes}
                editingId={editingQuiz?.id ?? null}
                deletingId={deletingId}
                onEdit={(quiz) => (editingQuiz = quiz)}
                onDelete={handleDeleteQuiz}
            />
        </Card.Content>
    </Card.Root>
</div>
