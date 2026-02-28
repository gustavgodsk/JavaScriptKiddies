export function generateBaseSlug(title: string, languageCode?: string): string {
    const baseSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-') // Replace non-alphanumeric chars with hyphens
        .replace(/^-+|-+$/g, ''); // Trim hyphens from start and end

    if (languageCode) {
        return `${baseSlug}-${languageCode}`;
    }

    return `${baseSlug}`;
}
export function generateUniqueSlug(title: string, languageCode?: string): string {
    const baseSlug = generateBaseSlug(title, languageCode);

    const randomHash = crypto.randomUUID().substring(0, 5);

    return `${baseSlug}-${randomHash}`;
}
