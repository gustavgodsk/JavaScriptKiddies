<script lang="ts">
    import '@fontsource-variable/jetbrains-mono';
    import Header from '$lib/components/Header.svelte';
    import Footer from '$lib/components/Footer.svelte';
    import FireworksContainer from '$lib/components/FireworksContainer.svelte';

    let { children } = $props();
</script>

<div class="flex min-h-screen flex-col bg-background-primary text-foreground-primary">
    <Header />

    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {@render children()}
    </main>

    <Footer />
</div>

<FireworksContainer />
