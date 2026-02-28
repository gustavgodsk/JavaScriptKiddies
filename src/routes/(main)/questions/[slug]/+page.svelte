<script lang="ts">
    let { data } = $props();
</script>

{#if data.question}
    <pre>{JSON.stringify(data.question)}</pre>
{/if}
