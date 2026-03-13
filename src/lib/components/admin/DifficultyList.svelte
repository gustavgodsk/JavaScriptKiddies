<script lang="ts">
    import type { Difficulty } from '$lib/server/db/types';
    import DifficultyItem from './DifficultyItem.svelte';

    interface Props {
        difficulties: Difficulty[];
    }

    let { difficulties }: Props = $props();
</script>

<div
    class="grid grid-cols-[100px_1fr_80px_auto] gap-x-10 gap-y-2 border-b pb-2 text-sm font-bold text-gray-500 uppercase"
>
    <p>Id</p>
    <p>Title</p>
    <p>Level</p>
</div>

<div class="grid grid-cols-[100px_1fr_80px_auto] gap-x-10 gap-y-4 pt-4">
    {#each difficulties as difficulty}
        <DifficultyItem {difficulty} />
    {/each}
</div>
