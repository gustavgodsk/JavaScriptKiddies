<script lang="ts">
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        onSubmit?: (value: Difficulty) => void;
    }

    let { onSubmit }: Props = $props();

    let id = $state('');
    let title = $state('');
    let level = $state<number>(1);

    function submit() {
        if (!id.trim() || !title.trim()) return;
        onSubmit?.({
            id: id.trim(),
            title: title.trim(),
            level: Number(level)
        });
        id = '';
        title = '';
        level = 1;
    }
</script>

<div
    class="grid grid-cols-[100px_1fr_80px] gap-x-10 gap-y-2 border-b pb-2 text-sm font-bold text-gray-500 uppercase"
>
    <p>Id</p>
    <p>Title</p>
    <p>Level</p>
</div>

<div class="grid grid-cols-[100px_1fr_80px] gap-x-10 pt-4">
    <input
        type="text"
        bind:value={id}
        placeholder="id"
        class="bg-transparent outline-none"
    />
    <input
        type="text"
        bind:value={title}
        placeholder="title"
        class="bg-transparent outline-none"
    />
    <input
        type="number"
        bind:value={level}
        class="bg-transparent outline-none"
    />
</div>

<div class="mt-4 flex gap-4">
    <button onclick={submit} class="text-xs font-bold uppercase text-orange-600">
        Add
    </button>
</div>