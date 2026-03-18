<script lang="ts">
    import Header from '$lib/components/utils/Header.svelte';
    import Footer from '$lib/components/utils/Footer.svelte';
    import FireworksContainer from '$lib/components/FireworksContainer.svelte';
    import { ModeWatcher } from 'mode-watcher';

    let { children } = $props();
</script>

<div class="flex min-h-screen flex-col bg-background text-foreground">
    <Header />

    {@render children()}

    <Footer />
</div>

<ModeWatcher />
<FireworksContainer />
