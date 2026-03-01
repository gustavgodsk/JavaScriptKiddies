<script lang="ts">
    import type { ClientQuestion } from '$lib/model/question';

    interface Props {
        question: ClientQuestion;
    }
    let { question }: Props = $props();
</script>

<div class="w-full bg-primary-500">
    <a href="/questions/{question.slug}">
        <p>{question.title}</p>
    </a>
</div>
