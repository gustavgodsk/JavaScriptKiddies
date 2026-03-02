<script lang="ts">
    import Question from '$lib/components/Question.svelte';
    import type { ClientQuestion } from '$lib/server/db/types.js';

    interface Props {
        data: {
            question: ClientQuestion;
        };
    }

    let { data }: Props = $props();
</script>

{#if data.question}
    <Question question={data.question} />
{/if}
