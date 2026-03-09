<script lang="ts">
    import type { Difficulty } from '$lib/server/db/types';

    interface Props {
        // We no longer omit 'id' because you want to define it yourself
        onSubmit?: (value: Difficulty) => void;
        label?: string;
    }

    let {
        onSubmit,
        label = 'Difficulty Name',
    }: Props = $props();

    // State for all three required fields
    let id = $state('');
    let title = $state('');
    let level = $state<number>(1);

    function submit() {
        const trimmedId = id.trim();
        const trimmedTitle = title.trim();

        // Ensure both identifier and title are present
        if (!trimmedId || !trimmedTitle) return;

        onSubmit?.({
            id: trimmedId,
            title: trimmedTitle,
            level: Number(level)
        });

        reset();
    }

    function reset() {
        id = '';
        title = '';
        level = 1;
    }
</script>

<div class="space-y-6">
    <div class="flex flex-col gap-2">
        <label class="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Unique ID (e.g., 'giga-hard')
        </label>
        <input
            type="text"
            bind:value={id}
            placeholder="Unique slug or ID..."
            class="w-full rounded-lg border border-zinc-200 p-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
    </div>

    <div class="flex flex-col gap-2">
        <label class="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            {label}
        </label>
        <input
            type="text"
            bind:value={title}
            placeholder="e.g., gigajhard"
            class="w-full rounded-lg border border-zinc-200 p-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
    </div>

    <div class="flex flex-col gap-2">
        <label class="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            Difficulty Rank (Level)
        </label>
        <input
            type="number"
            bind:value={level}
            min="1"
            class="w-full rounded-lg border border-zinc-200 p-3 text-sm focus:border-orange-500 focus:ring-1 focus:ring-orange-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
    </div>

    <div class="flex items-center justify-end gap-3 border-t border-zinc-100 pt-6 dark:border-zinc-800">
        <button
            onclick={reset}
            type="button"
            class="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
        >
            Reset
        </button>

        <button
            onclick={submit}
            type="button"
            class="rounded-lg bg-orange-600 px-6 py-2 text-sm font-bold text-white hover:bg-orange-700 active:scale-95"
        >
            Create Difficulty
        </button>
    </div>
</div>