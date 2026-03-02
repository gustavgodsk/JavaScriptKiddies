<!-- TODO FIX -->

<script lang="ts">
    // Svelte 5 Props
    let { question } = $props();

    // Optional: Handle local actions
    const handleEdit = () => {
        console.log('Editing question:', question.id);
    };
</script>

<tr class="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
    <td class="px-4 py-4 font-medium text-zinc-900 dark:text-white">
        {question.title}
    </td>
    <td class="px-4 py-4">
        <div class="flex gap-1 text-[10px] font-bold">
            {#each ['a', 'b', 'c', 'd', 'e'] as letter}
                {#if question[`option_${letter}`]}
                    <span
                        class="flex h-5 w-5 items-center justify-center rounded border border-zinc-200 bg-zinc-100 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                    >
                        {letter.toUpperCase()}
                    </span>
                {/if}
            {/each}
        </div>
    </td>
    <td class="px-4 py-4 text-right">
        <button
            onclick={handleEdit}
            class="text-sm font-semibold text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
        >
            Edit
        </button>
    </td>
</tr>
