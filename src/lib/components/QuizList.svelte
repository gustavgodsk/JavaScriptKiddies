<script lang="ts">
    import type { QuizWithStats } from '$lib/server/db/types';
    import QuizCard from './QuizCard.svelte';
    interface Props {
        quizzes: QuizWithStats[];
        pre?: boolean;
    }
    let { quizzes, pre = false }: Props = $props();
</script>

<div class="grid grid-cols-2 gap-10">
    {#each quizzes as quiz}
        <QuizCard {quiz} {pre} />
    {/each}
</div>
