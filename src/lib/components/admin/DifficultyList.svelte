<script lang="ts">
    import { Badge } from '$lib/components/ui/badge';
    import { Button } from '$lib/components/ui/button';
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        difficulties: Difficulty[];
        editingId?: string | null;
        deletingId?: string | null;
        onEdit?: (difficulty: Difficulty) => void;
        onDelete?: (id: string) => void;
    }

    let { difficulties, editingId = null, deletingId = null, onEdit, onDelete }: Props = $props();
</script>

<div class="overflow-hidden rounded-lg border">
    <table class="w-full text-left text-sm">
        <thead class="bg-zinc-50 text-xs tracking-wide text-zinc-600 uppercase">
            <tr>
                <th class="px-4 py-3">Id</th>
                <th class="px-4 py-3">Title</th>
                <th class="px-4 py-3">Level</th>
                <th class="px-4 py-3">Color</th>
                <th class="px-4 py-3 text-right">Actions</th>
            </tr>
        </thead>
        <tbody class="divide-y">
            {#each difficulties as difficulty (difficulty.id)}
                <tr class:opacity-70={deletingId === difficulty.id}>
                    <td class="px-4 py-3 font-mono text-xs">{difficulty.id}</td>
                    <td class="px-4 py-3">{difficulty.title}</td>
                    <td class="px-4 py-3">
                        <Badge variant="outline">{difficulty.level}</Badge>
                    </td>
                    <td class="px-4 py-3">{difficulty.color}</td>
                    <td class="px-4 py-3 text-right">
                        <div class="flex justify-end gap-2">
                            <Button
                                size="sm"
                                variant={editingId === difficulty.id ? 'secondary' : 'outline'}
                                onclick={() => onEdit?.(difficulty)}
                            >
                                Edit
                            </Button>
                            <Button
                                size="sm"
                                variant="destructive"
                                disabled={deletingId === difficulty.id}
                                onclick={() => onDelete?.(difficulty.id)}
                            >
                                {deletingId === difficulty.id ? 'Deleting…' : 'Delete'}
                            </Button>
                        </div>
                    </td>
                </tr>
            {:else}
                <tr>
                    <td colspan="5" class="px-4 py-8 text-center text-zinc-400">No difficulties yet.</td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>
