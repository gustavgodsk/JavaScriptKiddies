<script lang="ts">
    let { data } = $props();
</script>

{#each data.questions as question}
    <pre>{JSON.stringify(question)}</pre>
{/each}
