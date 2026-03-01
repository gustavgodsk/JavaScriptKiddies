<script lang="ts">
    import QuizList from '$lib/components/QuizList.svelte';
    import type { Quiz } from '$lib/model/quiz';

    interface Props {
        data: {
            quizzes: Quiz[];
        };
    }

    let { data }: Props = $props();
</script>

<h1>Welcome to JavaScriptKiddies</h1>

<QuizList quizzes={data.quizzes} />
