import { createHighlighter, type Highlighter } from 'shiki';

let highlighter: Highlighter;

const lightTheme = 'min-light';
const darkTheme = 'min-dark';

export async function highlight(code: string, lang: string) {
    if (!highlighter) {
        highlighter = await createHighlighter({
            themes: [lightTheme, darkTheme],
            langs: ['typescript', 'javascript', 'svelte', 'html', 'css', 'json']
        });
    }

    // Load language if not already loaded
    if (!highlighter.getLoadedLanguages().includes(lang)) {
        await highlighter.loadLanguage(lang as any);
    }

    return highlighter.codeToHtml(code, {
        lang,
        themes: {
            light: lightTheme,
            dark: darkTheme
        }
    });
}
