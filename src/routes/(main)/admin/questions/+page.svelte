<script>
    import AdmQuestionList from '$lib/components/admin/AdmQuestionList.svelte';
    import QuestionForm from '$lib/components/admin/QuestionForm.svelte';

    let { data } = $props();
</script>

<h2>Welcome to questions</h2>
<p>all questions</p>

<QuestionForm />
<AdmQuestionList questions={data.questions} />
