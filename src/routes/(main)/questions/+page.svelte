<script lang="ts">
    import QuestionCard from '$lib/components/QuestionCard.svelte';

    let { data } = $props();
</script>

<h1>ALL QUESTIONS</h1>

<div class="flex gap-10">
    {#each data.questions as question: ClientQuestion}
        <QuestionCard {question} />
    {/each}
</div>
