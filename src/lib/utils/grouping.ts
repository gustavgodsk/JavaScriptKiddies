import type { Language } from '$lib/server/db/types';

export interface LanguageGroup<T> {
    language: Language;
    items: T[];
}

export function groupByLanguage<T extends { language: Language | null }>(
    dataArray: T[],
    itemSorter?: (a: T, b: T) => number
): LanguageGroup<T>[] {
    const grouped = dataArray.reduce(
        (acc, item) => {
            const lang = item.language ?? {
                id: 'unknown',
                title: 'Unknown',
                code: 'unknown',
                iconCode: 'material-symbols:code'
            };
            const langId = lang.id;

            if (!acc[langId]) {
                acc[langId] = {
                    language: lang,
                    items: []
                };
            }

            acc[langId].items.push(item);
            return acc;
        },
        {} as Record<string, LanguageGroup<T>>
    );

    const groupedArray = Object.values(grouped);

    // Outer sort (alphabetically)
    groupedArray.sort((groupA, groupB) => {
        return groupA.language.title.localeCompare(groupB.language.title);
    });

    // Custom inner sort (optional)
    if (itemSorter) {
        groupedArray.forEach((group) => {
            group.items.sort(itemSorter);
        });
    }

    return groupedArray;
}
