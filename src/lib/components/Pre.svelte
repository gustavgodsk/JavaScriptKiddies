<script lang="ts">
    interface Props {
        obj: Object;
    }
    let { obj }: Props = $props();
</script>

<pre class="overflow-x-auto bg-slate-100 p-4 text-sm dark:bg-slate-800">{JSON.stringify(
        obj,
        null,
        2
    )}</pre>
