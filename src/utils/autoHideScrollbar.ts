/**
 * Zero-gutter floating overlay scrollbar controller.
 * Native scrollbars are hidden completely so no dark vertical strip or layout shift ever appears.
 * A sleek floating scrollbar appears only when hovering near the right edge of the viewport
 * (or of a scrollable `.sanctum-visible-scrollbar` dashboard widget) and supports clicking & dragging.
 */
export function installAutoHideScrollbar(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  // Avoid double-mounting in dev
  if ((window as unknown as Record<string, unknown>).__sanctumOverlayScrollbarInstalled) return;
  (window as unknown as Record<string, unknown>).__sanctumOverlayScrollbarInstalled = true;

  const ROOT_EDGE_PX = 28;
  const WIDGET_EDGE_PX = 22;
  const HIDE_DELAY_MS = 280;
  const MIN_ROOT_THUMB_PX = 36;
  const MIN_WIDGET_THUMB_PX = 28;

  // --- Root viewport floating scrollbar ---
  const rootRail = document.createElement('div');
  rootRail.className = 'sanctum-overlay-scrollbar';
  rootRail.setAttribute('aria-hidden', 'true');
  const rootThumb = document.createElement('div');
  rootThumb.className = 'sanctum-overlay-scrollbar-thumb';
  rootRail.appendChild(rootThumb);
  document.body.appendChild(rootRail);

  // --- Widget floating scrollbar (single reusable overlay) ---
  const widgetRail = document.createElement('div');
  widgetRail.className = 'sanctum-widget-overlay-scrollbar';
  widgetRail.setAttribute('aria-hidden', 'true');
  const widgetThumb = document.createElement('div');
  widgetThumb.className = 'sanctum-widget-overlay-scrollbar-thumb';
  widgetRail.appendChild(widgetThumb);
  document.body.appendChild(widgetRail);

  let rootVisible = false;
  let rootDragging = false;
  let rootDragStartY = 0;
  let rootDragStartScroll = 0;
  let rootHideTimer: number | null = null;

  let activeWidget: HTMLElement | null = null;
  let widgetVisible = false;
  let widgetDragging = false;
  let widgetDragStartY = 0;
  let widgetDragStartScroll = 0;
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

  const getRootMetrics = () => {
    const se = document.scrollingElement || document.documentElement;
    const viewportH = window.innerHeight;
    const scrollH = Math.max(se.scrollHeight, document.documentElement.scrollHeight, document.body.scrollHeight);
    const maxScroll = Math.max(0, scrollH - viewportH);
    const scrollTop = window.scrollY || se.scrollTop || 0;
    const trackH = Math.max(0, viewportH - 8);
    const thumbH = maxScroll > 0 ? Math.max(MIN_ROOT_THUMB_PX, Math.round((viewportH / scrollH) * trackH)) : 0;
    const maxThumbTop = Math.max(0, trackH - thumbH);
    const thumbTop = maxScroll > 0 ? Math.round((scrollTop / maxScroll) * maxThumbTop) : 0;
    return { se, scrollH, viewportH, maxScroll, scrollTop, trackH, thumbH, maxThumbTop, thumbTop };
  };

  const updateRootThumb = () => {
    const { maxScroll, thumbH, thumbTop } = getRootMetrics();
    if (maxScroll <= 1) {
      rootVisible = false;
      rootRail.removeAttribute('data-visible');
      return false;
    }
    rootThumb.style.height = `${thumbH}px`;
    rootThumb.style.transform = `translate3d(0, ${thumbTop}px, 0)`;
    return true;
  };

  const showRoot = () => {
    clearRootTimer();
    if (!updateRootThumb()) return;
    rootVisible = true;
    rootRail.setAttribute('data-visible', 'true');
  };

  const hideRootNow = () => {
    clearRootTimer();
    rootVisible = false;
    rootRail.removeAttribute('data-visible');
  };

  const scheduleHideRoot = () => {
    if (rootDragging || rootHideTimer !== null || !rootVisible) return;
    rootHideTimer = window.setTimeout(() => {
      rootHideTimer = null;
      if (!rootDragging) {
        rootVisible = false;
        rootRail.removeAttribute('data-visible');
      }
    }, HIDE_DELAY_MS);
  };

  const updateWidgetThumb = (el: HTMLElement) => {
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    if (maxScroll <= 1) {
      return false;
    }
    const rect = el.getBoundingClientRect();
    const inset = 3;
    const trackH = Math.max(0, rect.height - inset * 2);
    if (trackH <= MIN_WIDGET_THUMB_PX) return false;
    const thumbH = Math.max(MIN_WIDGET_THUMB_PX, Math.round((el.clientHeight / el.scrollHeight) * trackH));
    const maxThumbTop = Math.max(0, trackH - thumbH);
    const thumbTop = Math.round((el.scrollTop / maxScroll) * maxThumbTop);

    widgetRail.style.top = `${Math.round(rect.top + inset)}px`;
    widgetRail.style.left = `${Math.round(rect.right - 9)}px`;
    widgetRail.style.height = `${Math.round(trackH)}px`;
    widgetThumb.style.height = `${thumbH}px`;
    widgetThumb.style.transform = `translate3d(0, ${thumbTop}px, 0)`;
    return true;
  };

  const hideWidgetNow = () => {
    clearWidgetTimer();
    widgetVisible = false;
    activeWidget = null;
    widgetRail.removeAttribute('data-visible');
  };

  const showWidget = (el: HTMLElement) => {
    clearWidgetTimer();
    if (!updateWidgetThumb(el)) {
      if (!widgetDragging) hideWidgetNow();
      return;
    }
    activeWidget = el;
    widgetVisible = true;
    widgetRail.setAttribute('data-visible', 'true');
  };

  const scheduleHideWidget = () => {
    if (widgetDragging || widgetHideTimer !== null || !widgetVisible) return;
    widgetHideTimer = window.setTimeout(() => {
      widgetHideTimer = null;
      if (!widgetDragging) {
        hideWidgetNow();
      }
    }, HIDE_DELAY_MS);
  };

  // --- Root drag & click interactions ---
  rootThumb.addEventListener('pointerdown', (e: PointerEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    rootDragging = true;
    rootDragStartY = e.clientY;
    rootDragStartScroll = getRootMetrics().scrollTop;
    rootRail.setAttribute('data-dragging', 'true');
    showRoot();
  });

  rootRail.addEventListener('pointerdown', (e: PointerEvent) => {
    if (e.button !== 0 || e.target === rootThumb) return;
    e.preventDefault();
    const { maxScroll, trackH, thumbH, maxThumbTop } = getRootMetrics();
    if (maxScroll <= 1 || maxThumbTop <= 0) return;
    const clickY = e.clientY - 4 - thumbH / 2;
    const ratio = Math.min(1, Math.max(0, clickY / Math.max(1, trackH - thumbH)));
    window.scrollTo({ top: ratio * maxScroll, behavior: 'smooth' });
  });

  // --- Widget drag & click interactions ---
  widgetThumb.addEventListener('pointerdown', (e: PointerEvent) => {
    if (e.button !== 0 || !activeWidget) return;
    e.preventDefault();
    e.stopPropagation();
    widgetDragging = true;
    widgetDragStartY = e.clientY;
    widgetDragStartScroll = activeWidget.scrollTop;
    widgetRail.setAttribute('data-dragging', 'true');
    clearWidgetTimer();
  });

  widgetRail.addEventListener('pointerdown', (e: PointerEvent) => {
    if (e.button !== 0 || !activeWidget || e.target === widgetThumb) return;
    e.preventDefault();
    const el = activeWidget;
    const rect = widgetRail.getBoundingClientRect();
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    const thumbH = widgetThumb.getBoundingClientRect().height;
    const maxThumbTop = Math.max(1, rect.height - thumbH);
    const clickY = e.clientY - rect.top - thumbH / 2;
    const ratio = Math.min(1, Math.max(0, clickY / maxThumbTop));
    el.scrollTo({ top: ratio * maxScroll, behavior: 'smooth' });
  });

  // --- Global pointer & scroll handlers ---
  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;

    if (rootDragging) {
      const { maxScroll, maxThumbTop } = getRootMetrics();
      if (maxThumbTop > 0) {
        const deltaY = e.clientY - rootDragStartY;
        const nextScroll = rootDragStartScroll + (deltaY / maxThumbTop) * maxScroll;
        window.scrollTo(0, Math.min(maxScroll, Math.max(0, nextScroll)));
      }
      return;
    }

    if (widgetDragging && activeWidget) {
      const el = activeWidget;
      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      const trackH = widgetRail.getBoundingClientRect().height;
      const thumbH = widgetThumb.getBoundingClientRect().height;
      const maxThumbTop = Math.max(1, trackH - thumbH);
      const deltaY = e.clientY - widgetDragStartY;
      el.scrollTop = Math.min(maxScroll, Math.max(0, widgetDragStartScroll + (deltaY / maxThumbTop) * maxScroll));
      updateWidgetThumb(el);
      return;
    }

    const target = e.target as Node | null;
    const overRootRail = target === rootRail || target === rootThumb;
    const nearWindowRight = e.clientX >= window.innerWidth - ROOT_EDGE_PX;

    if (overRootRail || nearWindowRight) {
      showRoot();
    } else {
      scheduleHideRoot();
    }

    const overWidgetRail = target === widgetRail || target === widgetThumb;
    if (overWidgetRail && activeWidget) {
      clearWidgetTimer();
      return;
    }

    const elTarget = target instanceof Element ? target : null;
    const scrollBox = elTarget?.closest?.('.sanctum-visible-scrollbar') as HTMLElement | null;

    if (scrollBox) {
      const rect = scrollBox.getBoundingClientRect();
      const nearBoxRight = e.clientX >= rect.right - WIDGET_EDGE_PX && e.clientX <= rect.right + 4;
      if (nearBoxRight) {
        showWidget(scrollBox);
        return;
      }
    }

    scheduleHideWidget();
  };

  const onPointerUp = () => {
    if (rootDragging) {
      rootDragging = false;
      rootRail.removeAttribute('data-dragging');
    }
    if (widgetDragging) {
      widgetDragging = false;
      widgetRail.removeAttribute('data-dragging');
    }
  };

  const onScroll = (e: Event) => {
    if (rootVisible) {
      updateRootThumb();
    }
    if (widgetVisible && activeWidget && (e.target === activeWidget || e.target === document)) {
      updateWidgetThumb(activeWidget);
    }
  };

  const onResize = () => {
    if (rootVisible) updateRootThumb();
    if (widgetVisible && activeWidget) updateWidgetThumb(activeWidget);
  };

  const onPointerLeave = (e: MouseEvent) => {
    if (rootDragging || widgetDragging) return;
    if (e.clientX >= window.innerWidth - ROOT_EDGE_PX) {
      showRoot();
    } else {
      scheduleHideRoot();
      scheduleHideWidget();
    }
  };

  const onWindowBlur = () => {
    rootDragging = false;
    widgetDragging = false;
    rootRail.removeAttribute('data-dragging');
    widgetRail.removeAttribute('data-dragging');
    hideRootNow();
    hideWidgetNow();
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true, capture: true });
  window.addEventListener('resize', onResize, { passive: true });
  document.documentElement.addEventListener('mouseleave', onPointerLeave, { passive: true });
  window.addEventListener('blur', onWindowBlur, { passive: true });
}
