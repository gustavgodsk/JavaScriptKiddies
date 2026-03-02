<script lang="ts">
    import Question from '$lib/components/Question.svelte';

    let { data } = $props();
</script>

{#if data.question}
    <Question question={data.question} />
{/if}
