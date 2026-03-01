<script lang="ts">
    import type { Theme } from '$lib/model/theme';

    interface Props {
        text: string;
        theme: Theme;
        applyTheme: Function;
        currentTheme: Theme;
    }

    let { text, theme, applyTheme, currentTheme }: Props = $props();
</script>

<button
    onclick={() => applyTheme(theme)}
    class="bg-gray-200 dark:bg-gray-800 dark:text-gray-100 {currentTheme === theme
        ? 'bg-blue-500!'
        : ''}"
>
    {text}
</button>
