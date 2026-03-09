<script lang="ts">
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        difficulty: Difficulty;
    }

    let { difficulty }: Props = $props();
</script>

<div class="group contents">
    <p class="font-mono text-gray-400">{difficulty.id}</p>
    <p class="font-medium">{difficulty.title}</p>
    <p class="rounded bg-gray-100 px-2 text-center">{difficulty.level}</p>
</div>
