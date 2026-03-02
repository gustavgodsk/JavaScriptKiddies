<script lang="ts">
    import QuizList from '$lib/components/QuizList.svelte';
    import type { QuizWithStats } from '$lib/server/db/types';

    interface Props {
        data: {
            quizzes: QuizWithStats[];
        };
    }

    let { data }: Props = $props();
</script>

<h1>Welcome to JavaScriptKiddies</h1>

<QuizList quizzes={data.quizzes} />
