<script lang="ts">
    import { Badge } from '$lib/components/ui/badge';
    import { Button } from '$lib/components/ui/button';
    import type { AdminQuestion } from '$lib/server/db/types';

    interface Props {
        questions: AdminQuestion[];
        editingId?: number | null;
        deletingId?: number | null;
        onEdit?: (question: AdminQuestion) => void;
        onDelete?: (id: number) => void;
    }

    let { questions, editingId = null, deletingId = null, onEdit, onDelete }: Props = $props();
</script>

<div class="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
    <div class="overflow-x-auto">
        <table class="w-full text-left text-sm text-zinc-500 dark:text-zinc-400">
            <thead
                class="bg-zinc-50 text-xs text-zinc-700 uppercase dark:bg-zinc-800 dark:text-zinc-300"
            >
                <tr>
                    <th class="px-4 py-3">Question Title</th>
                    <th class="px-4 py-3">Meta</th>
                    <th class="px-4 py-3 text-right">Actions</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-zinc-200 dark:divide-zinc-800">
                {#each questions as q (q.id)}
                    <tr class:opacity-70={deletingId === q.id}>
                        <td class="px-4 py-4 font-medium text-zinc-900 dark:text-white">
                            <div class="grid gap-1">
                                <span>{q.title}</span>
                                <span class="font-mono text-xs text-zinc-400">{q.slug}</span>
                            </div>
                        </td>
                        <td class="px-4 py-4">
                            <div class="flex flex-wrap gap-2">
                                <Badge variant="outline">{q.language.title}</Badge>
                                <Badge variant="outline">{q.difficulty.title}</Badge>
                                <Badge variant="outline">{q.choices.length} choices</Badge>
                            </div>
                        </td>
                        <td class="px-4 py-4 text-right">
                            <div class="flex justify-end gap-2">
                                <Button
                                    size="sm"
                                    variant={editingId === q.id ? 'secondary' : 'outline'}
                                    onclick={() => onEdit?.(q)}
                                >
                                    Edit
                                </Button>
                                <Button
                                    size="sm"
                                    variant="destructive"
                                    disabled={deletingId === q.id}
                                    onclick={() => onDelete?.(q.id)}
                                >
                                    {deletingId === q.id ? 'Deleting…' : 'Delete'}
                                </Button>
                            </div>
                        </td>
                    </tr>
                {:else}
                    <tr>
                        <td colspan="3" class="py-10 text-center text-zinc-400">
                            No questions found in the database.
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </div>
</div>
