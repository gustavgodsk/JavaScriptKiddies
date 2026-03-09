<script lang="ts">
    import DifficultyList from '$lib/components/admin/DifficultyList.svelte';
    import DifficultyForm from '$lib/components/admin/DifficultyForm.svelte';
    import { invalidateAll } from '$app/navigation';
    import type { LayoutData } from './$types';
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();

    let isLoading = $state(false);
    let message = $state('');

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
            setTimeout(() => { message = ''; }, 2000);
        } catch (err) {
            message = (err as Error).message;
        } finally {
            isLoading = false;
        }
    }
</script>

<h2 class="mb-4 text-sm font-bold uppercase tracking-widest text-zinc-500">
    Add Difficulty
</h2>

<DifficultyForm onSubmit={handleAddDifficulty} />

<div class="h-6 mb-8 mt-2">
    {#if isLoading}
        <p class="text-xs text-zinc-400 animate-pulse uppercase">Saving...</p>
    {:else if message}
        <p class="text-xs font-bold text-orange-600 uppercase tracking-tighter">{message}</p>
    {/if}
</div>

<h2 class="mb-4 text-sm font-bold uppercase tracking-widest text-zinc-500">
    Existing Difficulties
</h2>

<DifficultyList difficulties={data.difficulties} />