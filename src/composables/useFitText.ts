import { nextTick, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue';

const MIN_PX = 24;

/** Finds the biggest type size that fits its box, so cards can be read from across a room. */
export function useFitText(box: Ref<HTMLElement | null>, text: () => string) {
  const fontSize = ref(MIN_PX);
  let observer: ResizeObserver | undefined;

  function fits(element: HTMLElement, size: number): boolean {
    element.style.fontSize = `${size}px`;
    return (
      element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight
    );
  }

  function fit(): void {
    const element = box.value;
    if (!element?.clientHeight) return;
    let low = MIN_PX;
    let high = element.clientHeight;
    while (high - low > 1) {
      const middle = Math.floor((low + high) / 2);
      if (fits(element, middle)) low = middle;
      else high = middle;
    }
    element.style.fontSize = `${low}px`;
    fontSize.value = low;
  }

  watch(text, () => void nextTick(fit), { flush: 'post' });

  onMounted(() => {
    fit();
    // The fallback font is a different width, so measure again once the real one arrives.
    void document.fonts?.ready.then(fit);
    if (!box.value) return;
    observer = new ResizeObserver(fit);
    observer.observe(box.value);
  });

  onBeforeUnmount(() => observer?.disconnect());

  return { fontSize };
}
