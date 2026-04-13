<script lang="ts">
    import { Button } from '$lib/components/ui/button';
    import type { AdminDifficultyInput } from '$lib/server/db/types';

    interface Props {
        initialValue?: AdminDifficultyInput | null;
        onSubmit?: (value: AdminDifficultyInput) => void;
        onCancelEdit?: () => void;
    }

    let { initialValue = null, onSubmit, onCancelEdit }: Props = $props();

    let id = $state('');
    let title = $state('');
    let level = $state<number>(0);
    let color = $state('blue');
    let activeEditId = $state<string | null>(null);

    $effect(() => {
        const nextEditId = initialValue?.id ?? null;
        if (nextEditId === activeEditId) return;
        activeEditId = nextEditId;

        if (initialValue) {
            id = initialValue.id;
            title = initialValue.title;
            level = initialValue.level ?? 0;
            color = initialValue.color ?? 'blue';
            return;
        }

        id = '';
        title = '';
        level = 0;
        color = 'blue';
    });

    function submit() {
        if (!id.trim() || !title.trim()) return;
        onSubmit?.({
            id: id.trim(),
            title: title.trim(),
            level: Number(level),
            color: color.trim() || 'blue'
        });
        if (!initialValue) {
            id = '';
            title = '';
            level = 0;
            color = 'blue';
        }
    }
</script>

<div class="grid gap-3 md:grid-cols-2">
    <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
        ID
        <input type="text" bind:value={id} placeholder="junior" class="rounded-md border px-3 py-2" />
    </label>
    <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
        Title
        <input type="text" bind:value={title} placeholder="Junior" class="rounded-md border px-3 py-2" />
    </label>
    <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
        Level
        <input type="number" bind:value={level} class="rounded-md border px-3 py-2" />
    </label>
    <label class="grid gap-1 text-xs font-semibold tracking-wide text-zinc-500 uppercase">
        Color
        <input type="text" bind:value={color} placeholder="blue" class="rounded-md border px-3 py-2" />
    </label>
</div>

<div class="mt-4 flex gap-2">
    <Button onclick={submit}>{initialValue ? 'Save difficulty' : 'Add difficulty'}</Button>
    {#if initialValue}
        <Button variant="outline" onclick={onCancelEdit}>Cancel edit</Button>
    {/if}
</div>
