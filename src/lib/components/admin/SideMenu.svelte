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
</script>

<aside class="flex h-screen w-64 flex-col border-r border-border bg-background">
    <div class="flex h-16 items-center border-b px-6">
        <span class="text-lg font-bold tracking-tight">
            {title}
        </span>
    </div>

    <nav class="flex-1 overflow-y-auto p-4">
        <ul class="space-y-1">
            {#each items as item}
                {@const targetPath = `${dir}/${item.page}`.replace(/\/\/+/g, '/')}

                {@const isActive = page.url.pathname === targetPath}

                <li>
                    <a
                        href={targetPath}
                        class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium
                        {isActive ? 'text-primary' : 'text-foreground hover:text-primary'}"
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
