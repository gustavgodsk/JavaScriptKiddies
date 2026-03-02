<script lang="ts">
    let { children } = $props();
</script>

<main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
    {@render children()}
</main>
