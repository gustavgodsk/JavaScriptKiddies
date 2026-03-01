<script lang="ts">
    import type { Quiz } from '$lib/model/quiz';
    import Pre from './Pre.svelte';

    interface Props {
        quiz: Quiz;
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
    </a>
</div>
