<script lang="ts">
    import type { ClientQuestion } from '$lib/model/question';

    interface Props {
        question: ClientQuestion;
    }
    let { question }: Props = $props();
</script>

<div class="w-full bg-primary-500">
    <a href="/questions/{question.slug}" class="flex justify-between">
        <p>{question.title}</p>
        <span>{question.difficulty.title}</span>
    </a>
</div>
