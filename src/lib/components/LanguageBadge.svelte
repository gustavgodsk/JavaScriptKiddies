<script lang="ts">
    import type { Language } from '$lib/server/db/types';
    import Badge from './ui/badge/badge.svelte';
    import Icon from '@iconify/svelte';

    interface Props {
        language: Language;
    }

    let { language }: Props = $props();
</script>

<Badge variant="outline">
    <div class="flex items-center gap-2 p-1">
        <Icon width="24" class="rounded-sm" icon={language.iconCode} />
        <span class="leading-0 tracking-tight">{language.title}</span>
    </div>
</Badge>
