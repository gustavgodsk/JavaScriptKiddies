<script lang="ts">
    import { Button } from '$lib/components/ui/button';
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        difficulty: Difficulty;
        deleting?: boolean;
        onDelete?: (id: string) => void;
    }

    let { difficulty, deleting = false, onDelete }: Props = $props();
</script>

<div class="group contents">
    <p class="font-mono text-gray-400">{difficulty.id}</p>
    <p class="font-medium">{difficulty.title}</p>
    <p class="rounded bg-gray-100 px-2 text-center">{difficulty.level}</p>
    <Button size="sm" variant="destructive" disabled={deleting} onclick={() => onDelete?.(difficulty.id)}>
        {deleting ? 'Deleting…' : 'Delete'}
    </Button>
</div>
