<script lang="ts">
    import DifficultyList from '$lib/components/admin/DifficultyList.svelte';
    import DifficultyForm from '$lib/components/admin/DifficultyForm.svelte';
    import { invalidateAll } from '$app/navigation';
    import { createMutation } from '$lib/utils/api.svelte';
    import type { LayoutData } from '../$types';
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();

    const saveDifficulty = createMutation<{ difficulty: Difficulty }, { difficulty: Difficulty }>(
        '/api/admin/difficulty/save',
        'POST'
    );

    let showSuccess = $state(false);

    async function handleAddDifficulty(newDifficulty: Difficulty) {
        const result = await saveDifficulty.mutate({ difficulty: newDifficulty });

        if (result) {
            showSuccess = true;
            await invalidateAll();
            setTimeout(() => {
                showSuccess = false;
            }, 2000);
        }
    }
</script>

<h2 class="mb-4 text-sm font-bold tracking-widest text-zinc-500 uppercase">Add Difficulty</h2>

<DifficultyForm onSubmit={handleAddDifficulty} />

<div class="mt-2 mb-8 h-6">
    {#if saveDifficulty.isLoading}
        <p class="animate-pulse text-xs text-zinc-400 uppercase">Saving...</p>
    {:else if saveDifficulty.error}
        <p class="text-xs font-bold tracking-tighter text-red-600 uppercase">
            Error: {saveDifficulty.error}
        </p>
    {:else if showSuccess}
        <p class="text-xs font-bold tracking-tighter text-green-600 uppercase">Added!</p>
    {/if}
</div>

<h2 class="mb-4 text-sm font-bold tracking-widest text-zinc-500 uppercase">
    Existing Difficulties
</h2>

<DifficultyList difficulties={data.difficulties} />
