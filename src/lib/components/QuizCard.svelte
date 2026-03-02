<script lang="ts">
    import type { QuizWithStats } from '$lib/server/db/types';
    import Pre from './Pre.svelte';

    interface Props {
        quiz: QuizWithStats;
        pre?: boolean;
    }
    let { quiz, pre = true }: Props = $props();
</script>

<div class="flex w-full flex-col bg-primary-500">
    {#if pre}
        <Pre obj={quiz} />
    {/if}
    <a href="/quiz/{quiz.slug}">
        <p>{quiz.title}</p>
        <p>success rate: {quiz.successRate}</p>
    </a>
</div>
