import { computed, reactive } from 'vue';

export function useCart() {
  const lines = reactive(new Map());

  const count = computed(() => [...lines.values()].reduce((sum, line) => sum + line.qty, 0));
  const total = computed(() => [...lines.values()].reduce((sum, line) => sum + line.price * line.qty, 0));

  function add(product) {
    const line = lines.get(product.id);
    if (line) line.qty++;
    else lines.set(product.id, { ...product, qty: 1 });
  }

  function takeOne(id) {
    const line = lines.get(id);
    if (line.qty > 1) line.qty--;
    else lines.delete(id);
  }

  return { lines, count, total, add, takeOne, clear: () => lines.clear() };
}
