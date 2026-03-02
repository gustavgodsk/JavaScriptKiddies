<script lang="ts">
    import SideMenu from '$lib/components/SideMenu.svelte';
    import type { AdminInfo } from './proxy+page.server';

    interface Props {
        data: AdminInfo;
    }

    let { data }: Props = $props();

    let currentTab = $state('overview');

    const adminItems = [
        { id: 'quiz', label: 'Quiz', icon: '1' },
        { id: 'question', label: 'Question', icon: '2' },
        { id: 'languages', label: 'Languages', icon: '3' },
        { id: 'difficulties', label: 'Difficulties', icon: '4' }
    ];

    $effect(() => {
        console.log(data);
    });
</script>

<div class="flex h-screen w-screen overflow-hidden bg-zinc-50 dark:bg-zinc-900">
    <SideMenu items={adminItems} bind:activeId={currentTab} title="Admin Panel" />

    <main class="flex-1 overflow-y-auto">
        <div class="p-6 lg:p-10">
            <header class="mb-8">
                <h1 class="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    {adminItems.find((i) => i.id === currentTab)?.label}
                </h1>
                <p class="text-zinc-500">balls balls balls</p>
            </header>

            <div
                class="w-full rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
            >
                {#if currentTab === 'quiz'}
                    <p class="text-zinc-500">loading balls...</p>
                {:else if currentTab === 'question'}
                    <p class="text-zinc-500">loading balls...</p>
                {:else if currentTab === 'languages'}
                    <p class="text-zinc-500">loading balls...</p>
                {:else if currentTab === 'difficulties'}
                    <p class="text-zinc-500">loading balls...</p>
                {/if}
            </div>
        </div>
    </main>
</div>

