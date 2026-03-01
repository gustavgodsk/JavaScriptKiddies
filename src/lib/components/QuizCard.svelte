<script lang="ts">
    import type { Quiz } from '$lib/model/quiz';

    interface Props {
        quiz: Quiz;
    }
    let { quiz }: Props = $props();
</script>

<a href="/quiz/{quiz.slug}">
    <div class="aspect-3/2 w-3xs bg-blue-200">
        <pre>{JSON.stringify(quiz)}</pre>
        <p>{quiz.title}</p>
    </div>
</a>
