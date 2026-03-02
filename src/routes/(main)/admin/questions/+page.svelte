<script lang="ts">
    import AdmQuestionList from '$lib/components/admin/AdmQuestionList.svelte';
    import QuestionForm from '$lib/components/admin/QuestionForm.svelte';
    import type { LayoutData } from '../$types.js';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();
</script>

<!-- TODO -->

<h2>Welcome to questions</h2>
<p>all questions</p>

<QuestionForm />
<AdmQuestionList questions={data.questions} />
