import type { Language } from '$lib/model/language';

export interface LanguageGroup<T> {
    language: Language;
    items: T[];
}

export function groupByLanguage<T extends { language: Language }>(
    dataArray: T[],
    itemSorter?: (a: T, b: T) => number // Optional sorting function for the inner items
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

    const groupedArray = Object.values(grouped);

    //Outer sort (alphabetically)
    groupedArray.sort((groupA, groupB) => {
        return groupA.language.title.localeCompare(groupB.language.title);
    });

    //Custom inner sort (optional)
    if (itemSorter) {
        groupedArray.forEach((group) => {
            group.items.sort(itemSorter);
        });
    }

    return groupedArray;
}
