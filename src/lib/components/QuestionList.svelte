<script lang="ts">
    import type { ClientQuestion } from '$lib/server/db/types';
    import QuestionCard from './QuestionCard.svelte';

    interface Props {
        questions: ClientQuestion[];
    }

    let { questions }: Props = $props();
</script>

<div class="grid grid-cols-4 gap-10">
    {#each questions as question}
        <QuestionCard {question} />
    {/each}
</div>
