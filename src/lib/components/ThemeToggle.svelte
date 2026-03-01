<script lang="ts">
    import type { Theme } from '$lib/model/theme';
    import ThemeButton from './ThemeButton.svelte';

    let currentTheme: Theme = $state('system');

    $effect(() => {
        const savedTheme = localStorage.getItem('theme') as Theme | null;
        if (savedTheme === 'light' || savedTheme === 'dark') {
            currentTheme = savedTheme;
        } else {
            currentTheme = 'system';
        }

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const handleChange = () => {
            if (currentTheme === 'system') {
                applyTheme('system');
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    });

    function applyTheme(theme: Theme) {
        currentTheme = theme;
        const htmlClassList = document.documentElement.classList;

        if (theme === 'dark') {
            htmlClassList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else if (theme === 'light') {
            htmlClassList.remove('dark');
            localStorage.setItem('theme', 'light');
        } else {
            localStorage.removeItem('theme');
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                htmlClassList.add('dark');
            } else {
                htmlClassList.remove('dark');
            }
        }
    }
</script>

<div class="flex" role="group">
    <ThemeButton text="☀️ Light" theme="light" {applyTheme} {currentTheme} />
    <ThemeButton text="🌙 Dark" theme="dark" {applyTheme} {currentTheme} />
    <ThemeButton text="💻 System" theme="system" {applyTheme} {currentTheme} />
</div>
