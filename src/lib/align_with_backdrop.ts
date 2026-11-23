const own_backdrop = (scene: Element): Element | undefined =>
  [...scene.querySelectorAll("[data-glass-backdrop]")].find(
    (backdrop) => backdrop.closest("[data-glass-scene]") === scene,
  );

export const align_with_backdrop = (copy: HTMLElement): (() => void) => {
  const surface = copy.parentElement;
  const scene = copy.closest("[data-glass-scene]");
  const backdrop = scene ? own_backdrop(scene) : undefined;
  if (!surface || !scene || !backdrop) return () => {};

  const align = () => {
    const from = surface.getBoundingClientRect();
    const to = backdrop.getBoundingClientRect();
    copy.style.setProperty("--copy-x", `${to.left - from.left}px`);
    copy.style.setProperty("--copy-y", `${to.top - from.top}px`);
    copy.style.setProperty("--copy-w", `${to.width}px`);
    copy.style.setProperty("--copy-h", `${to.height}px`);
    copy.style.setProperty(
      "--copy-position",
      getComputedStyle(backdrop).objectPosition,
    );
    copy.toggleAttribute("data-aligned", true);
  };

  align();
  const observer = new ResizeObserver(align);
  observer.observe(scene);
  observer.observe(surface);
  observer.observe(backdrop);
  return () => observer.disconnect();
};
