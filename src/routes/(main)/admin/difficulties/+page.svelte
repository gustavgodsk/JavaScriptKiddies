<script lang="ts">
    import DifficultyForm from '$lib/components/admin/DifficultyForm.svelte';
    import type { Difficulty } from '$lib/server/db/types';

    let isLoading = $state(false);
    let message = $state('');

    // This matches the Omit<Difficulty, 'id'> structure from the component
    async function handleAddDifficulty(newDifficulty: Difficulty) {
        isLoading = true;
        message = '';

        try {
            const response = await fetch('/api/admin/difficulties', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newDifficulty)
            });

            if (!response.ok) throw new Error('Failed to save difficulty');

            message = 'Successfully added!';
            // Optionally: invalidateAll() to refresh the page data if using SvelteKit load functions
        } catch (err) {
            message = 'Error: ' + (err as Error).message;
        } finally {
            isLoading = false;
        }
    }
</script>

<div class="max-w-2xl mx-auto p-8">
    <h1 class="text-2xl font-bold mb-6">Difficulties</h1>

    <div class="bg-white dark:bg-zinc-950 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <h2 class="text-lg font-medium mb-4">Add New Difficulty</h2>

        <DifficultyForm onSubmit={handleAddDifficulty} />

        {#if isLoading}
            <p class="mt-4 text-sm text-zinc-500 animate-pulse">Saving to database...</p>
        {/if}

        {#if message}
            <p class="mt-4 text-sm font-medium text-orange-600">{message}</p>
        {/if}
    </div>
</div>