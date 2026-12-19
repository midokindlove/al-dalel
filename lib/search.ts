import type { Resource } from './data';

export function normalizeSearchText(value: string): string {
  return value
    .toLocaleLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[إأآا]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\u0640/g, '')
    .replace(/^\/+/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchResources(items: Resource[], query: string): Resource[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];
  const terms = normalizedQuery.split(' ');
  return items
    .map((item) => {
      const fields = [
        { value: `${item.title_ar} ${item.title_en}`, weight: 3 },
        { value: `${item.description_ar} ${item.description_en}`, weight: 1 },
        { value: `${item.command || ''} ${item.tags.join(' ')}`, weight: 2 },
        { value: item.author, weight: 0.5 },
      ];
      const score = fields.reduce((best, field) => {
        const text = normalizeSearchText(field.value);
        const fieldScore = text === normalizedQuery ? 100 * field.weight
          : text.startsWith(normalizedQuery) ? 80 * field.weight
            : text.includes(normalizedQuery) ? 60 * field.weight
              : terms.every((term) => text.includes(term)) ? 35 * field.weight : 0;
        return Math.max(best, fieldScore);
      }, 0);
      return { item, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ item }) => item);
}
