<script lang="ts">
    import DifficultyList from '$lib/components/admin/DifficultyList.svelte';
    import DifficultyForm from '$lib/components/admin/DifficultyForm.svelte';
    import { invalidateAll } from '$app/navigation';
    import type { LayoutData } from '../$types';
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();

    let isLoading = $state(false);
    let message = $state('');

    //todo: handleDeleteDifficulty

    async function handleAddDifficulty(newDifficulty: Difficulty) {
        isLoading = true;
        message = '';

        try {
            const response = await fetch('/api/admin/difficulty/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ difficulty: newDifficulty })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                message = `Error: ${errorData.message || response.statusText}`;
                return;
            }

            message = 'Added!';
            await invalidateAll();
            setTimeout(() => {
                message = '';
            }, 2000);
        } catch (err) {
            message = (err as Error).message;
        } finally {
            isLoading = false;
        }
    }
</script>

<h2 class="mb-4 text-sm font-bold tracking-widest text-zinc-500 uppercase">Add Difficulty</h2>

<DifficultyForm onSubmit={handleAddDifficulty} />

<div class="mt-2 mb-8 h-6">
    {#if isLoading}
        <p class="animate-pulse text-xs text-zinc-400 uppercase">Saving...</p>
    {:else if message}
        <p class="text-xs font-bold tracking-tighter text-orange-600 uppercase">{message}</p>
    {/if}
</div>

<h2 class="mb-4 text-sm font-bold tracking-widest text-zinc-500 uppercase">
    Existing Difficulties
</h2>

<DifficultyList difficulties={data.difficulties} />

