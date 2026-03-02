<script lang="ts">
    import type { LayoutData } from './$types';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();
</script>

<h1>WELCOIME TO DASHBOARD MAIN PAGE</h1>

<h2>All quizzes:</h2>
{#each data.quizzes as quiz}
    <p>{quiz.title}</p>
{/each}
