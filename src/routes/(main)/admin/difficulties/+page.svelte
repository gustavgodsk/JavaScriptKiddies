<script lang="ts">
    import DifficultyList from '$lib/components/admin/DifficultyList.svelte';
    import type { LayoutData } from '../$types.js';

    interface Props {
        data: LayoutData;
    }

    let { data }: Props = $props();
</script>

<!-- TODO -->

<h2>Welcome to all difficulties</h2>

<DifficultyList difficulties={data.difficulties} />
