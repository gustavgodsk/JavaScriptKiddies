<script lang="ts">
    import { page } from '$app/state';

    interface MenuItem {
        page: string;
        label: string;
        icon?: any;
    }

    interface Props {
        items: MenuItem[];
        dir?: string;
        title?: string;
        onSelect?: (id: string) => void;
    }

    let { items, title = 'Navigation', dir = '' }: Props = $props();

    let activeId = $derived(page.url.pathname.replace(/^\//, '') || 'home');
</script>

<aside
    class="flex h-screen w-64 flex-col border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
>
    <div class="flex h-16 items-center border-b border-zinc-200 px-6 dark:border-zinc-800">
        <span class="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">
            {title}
        </span>
    </div>

    <nav class="flex-1 overflow-y-auto p-4">
        <ul class="space-y-1">
            {#each items as item}
                <li>
                    <a
                        href="{dir}/{item.page}"
                        class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors
						{activeId === item.page
                            ? 'bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400'
                            : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50'}"
                    >
                        {#if item.icon}
                            <span class="text-lg">{item.icon}</span>
                        {/if}
                        {item.label}
                    </a>
                </li>
            {/each}
        </ul>
    </nav>
</aside>
