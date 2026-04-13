<script lang="ts">
    import DifficultyList from '$lib/components/admin/DifficultyList.svelte';
    import DifficultyForm from '$lib/components/admin/DifficultyForm.svelte';
    import * as Card from '$lib/components/ui/card';
    import { invalidateAll } from '$app/navigation';
    import { createMutation } from '$lib/utils/api.svelte';
    import type { LayoutData } from '../$types';
    import type { AdminDifficultyInput, Difficulty } from '$lib/server/db/types';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();

    const saveDifficulty = createMutation<{ difficulty: AdminDifficultyInput }, { difficulty: Difficulty }>(
        '/api/admin/difficulty/save',
        'POST'
    );
    const deleteDifficulty = createMutation<{ id: string }, { difficulty: string }>(
        '/api/admin/difficulty/delete',
        'POST'
    );

    let editingDifficulty = $state<Difficulty | null>(null);
    let deletingId = $state<string | null>(null);

    let showSuccess = $state(false);

    async function handleAddDifficulty(newDifficulty: AdminDifficultyInput) {
        const result = await saveDifficulty.mutate({ difficulty: newDifficulty });

        if (result) {
            showSuccess = true;
            editingDifficulty = null;
            await invalidateAll();
            setTimeout(() => {
                showSuccess = false;
            }, 2000);
        }
    }

    async function handleDeleteDifficulty(id: string) {
        deletingId = id;
        const result = await deleteDifficulty.mutate({ id });
        deletingId = null;
        if (!result) return;
        if (editingDifficulty?.id === id) {
            editingDifficulty = null;
        }
        await invalidateAll();
    }

    function clearEditingDifficulty() {
        editingDifficulty = null;
    }
</script>

<div class="grid max-w-5xl gap-6 p-4">
    <Card.Root>
        <Card.Header>
            <Card.Title>{editingDifficulty ? 'Edit difficulty' : 'Add difficulty'}</Card.Title>
            <Card.Description>Manage question and quiz difficulty levels.</Card.Description>
        </Card.Header>
        <Card.Content>
            <DifficultyForm
                initialValue={editingDifficulty}
                onSubmit={handleAddDifficulty}
                onCancelEdit={clearEditingDifficulty}
            />
            <div class="mt-3 h-5">
                {#if saveDifficulty.isLoading}
                    <p class="text-xs font-semibold tracking-wide text-zinc-500 uppercase">Saving…</p>
                {:else if saveDifficulty.error}
                    <p class="text-xs font-semibold text-red-600">{saveDifficulty.error}</p>
                {:else if deleteDifficulty.error}
                    <p class="text-xs font-semibold text-red-600">{deleteDifficulty.error}</p>
                {:else if showSuccess}
                    <p class="text-xs font-semibold text-green-600">Saved.</p>
                {/if}
            </div>
        </Card.Content>
    </Card.Root>

    <Card.Root>
        <Card.Header>
            <Card.Title>Existing difficulties</Card.Title>
        </Card.Header>
        <Card.Content>
            <DifficultyList
                difficulties={data.difficulties}
                editingId={editingDifficulty?.id ?? null}
                deletingId={deletingId}
                onEdit={(difficulty) => (editingDifficulty = difficulty)}
                onDelete={handleDeleteDifficulty}
            />
        </Card.Content>
    </Card.Root>
</div>
