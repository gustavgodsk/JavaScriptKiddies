<script lang="ts" module>
    import ThemeToggle from './ThemeToggle.svelte';
</script>

<div class="flex flex-row justify-between bg-blue-500 px-10">
    <div class="flex flex-row items-center gap-10 underline">
        <a href="/">Home</a>
        <a href="/quiz">All quizzes</a>
        <a href="/questions">All questions</a>
    </div>
    <ThemeToggle />
</div>
