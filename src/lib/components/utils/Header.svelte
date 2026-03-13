<script lang="ts" module>
    import ThemeToggle from './ThemeToggle.svelte';
</script>

<div class="flex w-full items-center bg-primary px-10 py-2">
    <div class="flex gap-10 underline">
        <a href="/">Home</a>
        <a href="/quiz">All quizzes</a>
        <a href="/questions">All questions</a>
    </div>

    <div class="ml-auto flex items-center gap-10">
        <a href="/admin" class="underline">Admin</a>
        <ThemeToggle />
    </div>
</div>
