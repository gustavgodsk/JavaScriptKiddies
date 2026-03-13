<script lang="ts">
    interface Props {
        obj: Object;
    }
    let { obj }: Props = $props();
</script>

<pre class="overflow-x-auto p-4 text-sm">{JSON.stringify(obj, null, 2)}</pre>
