<script>
    let { data } = $props();
</script>

<h1>Welcome to JavaScriptKiddies</h1>
<h2>ALL QUIZZES</h2>

<div>
    {#each data.quizzes as q}
        <a href="./quiz/{q.slug}">
            <pre>{JSON.stringify(q)}</pre>
        </a>
    {/each}
</div>
