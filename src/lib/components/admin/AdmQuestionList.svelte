<script lang="ts">
    import type { AdminQuestion } from '$lib/server/db/types';
    import QuestionItem from './QuestionItem.svelte';

    let { questions }: { questions: AdminQuestion[] } = $props();
</script>

<!-- TODO FIX -->

<div class="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
    <div class="overflow-x-auto">
        <table class="w-full text-left text-sm text-zinc-500 dark:text-zinc-400">
            <thead
                class="bg-zinc-50 text-xs text-zinc-700 uppercase dark:bg-zinc-800 dark:text-zinc-300"
            >
                <tr>
                    <th class="px-4 py-3">Question Title</th>
                    <th class="px-4 py-3">Options Available</th>
                    <th class="px-4 py-3 text-right">Actions</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-zinc-200 dark:divide-zinc-800">
                {#each questions as q (q.id)}
                    <QuestionItem question={q} />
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
