<script lang="ts">
    import type { Language } from '$lib/server/db/types';
    import { highlight } from '$lib/utils/shiki';

    interface Props {
        code: string;
        language: Language;
    }

    let { code, language }: Props = $props();
</script>

<div class="relative">
    <div class="absolute top-0 right-0 m-2 rounded-sm p-1">
        {language.code}
    </div>

    {#await highlight(code, language.code) then html}
        <div>
            {@html html}
        </div>
    {:catch error}
        <pre class="bg-destructive/50 p-4 text-destructive"><code
                >Failed to highlight code: {error}</code
            ></pre>
    {/await}
</div>
