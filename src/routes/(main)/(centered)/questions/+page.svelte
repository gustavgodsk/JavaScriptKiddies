<script lang="ts">
    import QuestionCard from '$lib/components/QuestionCard.svelte';
    import QuestionList from '$lib/components/QuestionList.svelte';
    import type { ClientQuestion } from '$lib/model/question.js';
    import { groupByLanguage } from '$lib/utils/grouping';

    interface Props {
        data: {
            questions: ClientQuestion[];
        };
    }

    let { data }: Props = $props();
    let groupedQuestions = $derived(
        groupByLanguage(data.questions, (a, b) => {
            return a.difficulty.level - b.difficulty.level;
        })
    );
</script>

<h1>ALL QUESTIONS</h1>
<QuestionList questions={data.questions} />

<h2>Questions grouped by language (sorted by difficulty)</h2>
<div class="flex flex-col bg-primary-200 p-4">
    {#each groupedQuestions as group}
        <div class="flex flex-col">
            <h3>{group.language.title}</h3>
            {#each group.items as question}
                <QuestionCard {question} />
            {/each}
        </div>
    {/each}
</div>
