<script lang="ts">
    import { Badge } from '$lib/components/ui/badge';
    import { Button } from '$lib/components/ui/button';
    import type { AdminQuestion } from '$lib/server/db/types';

    interface Props {
        question: AdminQuestion;
        onEdit?: (question: AdminQuestion) => void;
        onDelete?: (id: number) => void;
    }

    let { question, onEdit, onDelete }: Props = $props();
</script>

<tr class="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/50">
    <td class="px-4 py-4 font-medium text-zinc-900 dark:text-white">{question.title}</td>
    <td class="px-4 py-4">
        <div class="flex flex-wrap gap-2 text-[10px] font-bold">
            <Badge variant="outline">{question.language.title}</Badge>
            <Badge variant="outline">{question.difficulty.title}</Badge>
            <Badge variant="outline">{question.choices.length} choices</Badge>
        </div>
    </td>
    <td class="px-4 py-4 text-right">
        <div class="flex justify-end gap-2">
            <Button size="sm" variant="outline" onclick={() => onEdit?.(question)}>Edit</Button>
            <Button size="sm" variant="destructive" onclick={() => onDelete?.(question.id)}>Delete</Button>
        </div>
    </td>
</tr>
