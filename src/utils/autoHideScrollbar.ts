/**
 * Reveals the page scrollbar (and inner `.sanctum-visible-scrollbar` widget scrollbars)
 * only when the pointer hovers near the right edge.
 */
export function installAutoHideScrollbar(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const ROOT_EDGE_PX = 28;
  const WIDGET_EDGE_PX = 22;
  const HIDE_DELAY_MS = 280;

  const root = document.documentElement;
  let rootHideTimer: number | null = null;
  let activeWidget: HTMLElement | null = null;
  let widgetHideTimer: number | null = null;

  const clearRootTimer = () => {
    if (rootHideTimer !== null) {
      window.clearTimeout(rootHideTimer);
      rootHideTimer = null;
    }
  };

  const clearWidgetTimer = () => {
    if (widgetHideTimer !== null) {
      window.clearTimeout(widgetHideTimer);
      widgetHideTimer = null;
    }
  };

  const showRoot = () => {
    clearRootTimer();
    root.classList.add('sanctum-edge-hover');
  };

  const scheduleHideRoot = () => {
    if (rootHideTimer !== null) return;
    rootHideTimer = window.setTimeout(() => {
      rootHideTimer = null;
      root.classList.remove('sanctum-edge-hover');
    }, HIDE_DELAY_MS);
  };

  const setActiveWidget = (el: HTMLElement | null) => {
    if (el === activeWidget) {
      if (el) clearWidgetTimer();
      return;
    }
    if (activeWidget) {
      activeWidget.removeAttribute('data-edge-hover');
    }
    activeWidget = el;
    if (activeWidget) {
      clearWidgetTimer();
      activeWidget.setAttribute('data-edge-hover', 'true');
    }
  };

  const scheduleHideWidget = () => {
    if (!activeWidget || widgetHideTimer !== null) return;
    widgetHideTimer = window.setTimeout(() => {
      widgetHideTimer = null;
      setActiveWidget(null);
    }, HIDE_DELAY_MS);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;

    const isDragging = (e.buttons & 1) === 1;
    const nearWindowRight = e.clientX >= window.innerWidth - ROOT_EDGE_PX;

    if (nearWindowRight || (isDragging && root.classList.contains('sanctum-edge-hover'))) {
      showRoot();
    } else {
      scheduleHideRoot();
    }

    const target = e.target as HTMLElement | null;
    const scrollBox = target?.closest?.('.sanctum-visible-scrollbar') as HTMLElement | null;

    if (scrollBox) {
      const rect = scrollBox.getBoundingClientRect();
      const nearBoxRight = e.clientX >= rect.right - WIDGET_EDGE_PX && e.clientX <= rect.right + 4;
      if (nearBoxRight || (isDragging && scrollBox === activeWidget)) {
        setActiveWidget(scrollBox);
        return;
      }
    }

    if (isDragging && activeWidget) return;
    scheduleHideWidget();
  };

  const onPointerLeave = (e: MouseEvent) => {
    if (e.clientX >= window.innerWidth - ROOT_EDGE_PX) {
      showRoot();
    } else {
      scheduleHideRoot();
    }
  };

  const onWindowBlur = () => {
    clearRootTimer();
    clearWidgetTimer();
    root.classList.remove('sanctum-edge-hover');
    setActiveWidget(null);
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  document.documentElement.addEventListener('mouseleave', onPointerLeave, { passive: true });
  window.addEventListener('blur', onWindowBlur, { passive: true });
}
