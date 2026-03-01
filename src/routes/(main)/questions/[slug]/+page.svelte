<script lang="ts">
    import Question from '$lib/components/Question.svelte';

    let { data } = $props();
</script>

{#if data.question}
    <pre>{JSON.stringify(data.question)}</pre>
    <Question question={data.question} />
{/if}
