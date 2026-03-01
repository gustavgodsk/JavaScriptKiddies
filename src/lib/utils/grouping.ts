import type { Language } from '$lib/model/language';

export interface LanguageGroup<T> {
    language: Language;
    items: T[];
}

export function groupByLanguage<T extends { language: Language }>(
    dataArray: T[]
): LanguageGroup<T>[] {
    const grouped = dataArray.reduce(
        (acc, item) => {
            const langId = item.language.id;

            if (!acc[langId]) {
                acc[langId] = {
                    language: item.language,
                    items: []
                };
            }

            acc[langId].items.push(item);

            return acc;
        },
        {} as Record<string, LanguageGroup<T>>
    );

    return Object.values(grouped);
}
