<script lang="ts">
    import type { Quiz } from '$lib/model/quiz';
    import QuizCard from './QuizCard.svelte';
    interface Props {
        quizzes: Quiz[];
        pre?: boolean;
    }
    let { quizzes, pre = false }: Props = $props();
</script>

<div class="grid grid-cols-2 gap-10">
    {#each quizzes as quiz}
        <QuizCard {quiz} {pre} />
    {/each}
</div>
