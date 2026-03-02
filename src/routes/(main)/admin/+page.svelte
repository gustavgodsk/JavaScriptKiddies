<script lang="ts">
    import type { AdminInfo } from './proxy+layout.server';

    interface Props {
        data: AdminInfo;
    }

    let { data }: Props = $props();
</script>

<h1>WELCOIME TO DASHBOARD MAIN PAGE</h1>

<h2>All quizzes:</h2>
{#each data.quizzes as quiz}
    <p>{quiz.title}</p>
{/each}
