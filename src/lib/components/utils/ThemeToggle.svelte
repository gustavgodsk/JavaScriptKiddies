<script lang="ts">
    import { Sun, Moon } from '@lucide/svelte';

    let isDark = $state(false);

    $effect(() => {
        isDark = document.documentElement.classList.contains('dark');

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const handleChange = (e: MediaQueryListEvent) => {
            if (!localStorage.getItem('theme')) {
                isDark = e.matches;
                if (isDark) {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    });

    function toggleTheme() {
        isDark = !isDark;

        if (isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }
</script>

<button onclick={toggleTheme} class="cursor-pointer p-2" aria-label="Toggle theme">
    {#if isDark}
        <Sun />
    {:else}
        <Moon />
    {/if}
</button>
