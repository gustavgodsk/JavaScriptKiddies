<script lang="ts">
    import type { Difficulty } from '$lib/server/db/types';
    import Badge from './ui/badge/badge.svelte';

    interface Props {
        difficulty: Difficulty;
    }

    let { difficulty }: Props = $props();
</script>

<Badge variant="outline" style="background-color: {difficulty.color};">
    <span class="">{difficulty.title}</span>
</Badge>
