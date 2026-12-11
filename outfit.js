export const CATEGORIES = ['Üst', 'Alt', 'Dış giyim', 'Ayakkabı', 'Aksesuar'];

const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Basit kural tabanlı kombin motoru.
// Gerçek yapay zekaya geçmek için bu fonksiyonun içini bir görsel/LLM API çağrısıyla değiştirebilirsin.
export function generateOutfit(items) {
  const byCat = (c) => items.filter((i) => i.category === c);
  const tops = byCat('Üst');
  const bottoms = byCat('Alt');
  if (tops.length === 0 || bottoms.length === 0) return null;

  const outfit = [pick(tops), pick(bottoms)];
  ['Dış giyim', 'Ayakkabı', 'Aksesuar'].forEach((c) => {
    const list = byCat(c);
    if (list.length > 0) outfit.push(pick(list));
  });
  return outfit;
}
