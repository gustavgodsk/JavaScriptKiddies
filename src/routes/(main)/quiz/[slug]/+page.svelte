<script lang="ts">
    import Quiz from '$lib/components/Quiz.svelte';
    import { createQuizManager } from '$lib/stores/quizManager.svelte';

    let { data } = $props();

    createQuizManager(() => data.questions);
</script>

<Quiz questions={data.questions} />
