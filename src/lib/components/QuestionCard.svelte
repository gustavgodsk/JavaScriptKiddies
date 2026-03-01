<script lang="ts">
    import type { ClientQuestion } from '$lib/model/question';

    interface Props {
        question: ClientQuestion;
    }
    let { question }: Props = $props();
</script>

<a href="/questions/{question.slug}">
    <div class="aspect-3/2 w-3xs bg-green-200">
        <p>{question.title}</p>
    </div>
</a>
