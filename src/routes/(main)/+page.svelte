<script>
    import QuizCard from '$lib/components/QuizCard.svelte';

    let { data } = $props();
</script>

<h1>Welcome to JavaScriptKiddies</h1>

<div class="flex flex-col gap-10">
    {#each data.quizzes as quiz}
        <QuizCard {quiz} />
    {/each}
</div>
