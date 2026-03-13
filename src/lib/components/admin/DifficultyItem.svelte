<script lang="ts">
    import { invalidateAll } from '$app/navigation';
    import type { Difficulty } from '$lib/server/db/types';
    import { createMutation } from '$lib/utils/api.svelte';

    interface Props {
        difficulty: Difficulty;
    }

    let { difficulty }: Props = $props();

    const deleteDifficulty = createMutation<{ id: string }, { difficulty: Difficulty }>(
        '/api/admin/difficulty/delete',
        'POST'
    );

    let showSuccess = $state(false);

    async function handleDeleteDifficulty(id: string) {
        const result = await deleteDifficulty.mutate({ id });

        if (result) {
            showSuccess = true;
            await invalidateAll();
            setTimeout(() => {
                showSuccess = false;
            }, 2000);
        }
    }
</script>

<div class="group contents">
    <p class="font-mono text-gray-400">{difficulty.id}</p>
    <p class="font-medium">{difficulty.title}</p>
    <p class="rounded bg-gray-100 px-2 text-center">{difficulty.level}</p>
    <button
        onclick={() => handleDeleteDifficulty(difficulty.id)}
        class="rounded-md bg-destructive px-4 py-2 text-destructive-foreground hover:bg-destructive/90"
    >
        {#if deleteDifficulty.isLoading}
            <span>LOADING...</span>
        {:else if deleteDifficulty.error}
            <span>ERROR...</span>
        {:else}
            <span>Delete</span>
        {/if}
    </button>
</div>
