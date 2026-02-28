<script lang="ts">
    let { data } = $props();
</script>

{#each data.questions as question}
    <a href="/questions/{question.slug}">{question.title}</a>
{/each}
