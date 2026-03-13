<script lang="ts">
    import type { ClientQuestion } from '$lib/server/db/types';

    interface Props {
        question: ClientQuestion;
    }
    let { question }: Props = $props();
</script>

<div class="w-full bg-card">
    <a href="/questions/{question.slug}" class="flex justify-between">
        <p>{question.title}</p>
        <span>{question.difficulty.title}</span>
    </a>
</div>
