<script lang="ts">
    import QuizList from '$lib/components/QuizList.svelte';
    import type { QuizWithStats } from '$lib/server/db/types';
    import { groupByLanguage } from '$lib/utils/grouping';

    interface Props {
        data: {
            quizzes: QuizWithStats[];
        };
    }

    let { data }: Props = $props();
    let groupedQuizzes = $derived(groupByLanguage(data.quizzes));
</script>

<h1>All quizzes</h1>

<QuizList quizzes={data.quizzes} />

<h2>Quizzes grouped by language</h2>
<div class="flex flex-col gap-4 bg-primary-200 p-4">
    {#each groupedQuizzes as group}
        <div class="flex flex-col bg-primary-300">
            <h3>{group.language.title}</h3>
            <QuizList quizzes={group.items} pre={true} />
        </div>
    {/each}
</div>
