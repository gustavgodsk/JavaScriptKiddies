<script lang="ts">
    import DifficultyList from '$lib/components/admin/DifficultyList.svelte';
    import DifficultyForm from '$lib/components/admin/DifficultyForm.svelte';
    import type { LayoutData } from '../$types.js';
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();

    let isLoading = $state(false);
    let message = $state('');

    // This matches the Omit<Difficulty, 'id'> structure from the component
    async function handleAddDifficulty(newDifficulty: Difficulty) {
        isLoading = true;
        message = '';

        try {
            const response = await fetch('/api/admin/difficulty/save', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ difficulty: newDifficulty })
            });

            if (!response.ok) throw new Error(`Failed to save difficulty: ${response.statusText}`);

            message = 'Successfully added!';
            // Optionally: invalidateAll() to refresh the page data if using SvelteKit load functions
        } catch (err) {
            message = 'Error: ' + (err as Error).message;
        } finally {
            isLoading = false;
        }
    }
</script>

<!-- TODO -->

<h2>Welcome to all difficulties</h2>

<DifficultyList difficulties={data.difficulties} />

<div class="mx-auto max-w-2xl p-8">
    <h1 class="mb-6 text-2xl font-bold">Difficulties</h1>

    <div
        class="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
        <h2 class="mb-4 text-lg font-medium">Add New Difficulty</h2>

        <DifficultyForm onSubmit={handleAddDifficulty} />

        {#if isLoading}
            <p class="mt-4 animate-pulse text-sm text-zinc-500">Saving to database...</p>
        {/if}

        {#if message}
            <p class="mt-4 text-sm font-medium text-orange-600">{message}</p>
        {/if}
    </div>
</div>
>>>>>>> 78c38fed53732ae9e059f36da733fc15a4427dbc
