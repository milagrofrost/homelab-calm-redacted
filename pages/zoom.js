// Mermaid's flowchart tooltips need selection.transition(), which this import adds.
import 'd3-transition';

// Diagram zoom: Ctrl+scroll to zoom, drag to move, double-click to reset.
if (typeof document !== 'undefined') {
  const box = (e) => e.target.closest?.('.docusaurus-mermaid-container');
  const reset = (el, svg) => {
    delete el.dataset.zoom;
    el.style.cssText = '';
    svg.style.width = svg.dataset.width || '';
    svg.style.maxWidth = svg.dataset.maxWidth || '';
  };
  const zoom = (el, factor, clientX, clientY) => {
    const svg = el.querySelector('svg');
    if (!svg) return;
    if (!el.dataset.zoom) {
      svg.dataset.width = svg.style.width;
      svg.dataset.maxWidth = svg.style.maxWidth;
      svg.dataset.base = svg.getBoundingClientRect().width;
    }
    const old = Number(el.dataset.zoom || 1);
    const next = Math.min(12, Math.max(1, old * factor));
    if (next === 1) return reset(el, svg);
    const rect = el.getBoundingClientRect();
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left;
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top;
    const left = el.scrollLeft;
    const top = el.scrollTop;
    el.dataset.zoom = next;
    el.style.cssText = 'overflow:auto;max-height:80vh;cursor:grab';
    svg.style.maxWidth = 'none';
    svg.style.width = `${svg.dataset.base * next}px`;
    // Keep the chosen point in place.
    el.scrollLeft = (left + x) * (next / old) - x;
    el.scrollTop = (top + y) * (next / old) - y;
  };
  document.addEventListener('wheel', (e) => {
    const el = box(e);
    if (!el || !e.ctrlKey) return;
    e.preventDefault();
    zoom(el, e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX, e.clientY);
  }, { passive: false });
  const addButtons = () => {
    document.querySelectorAll('.docusaurus-mermaid-container').forEach((el) => {
      if (el.previousElementSibling?.classList.contains('zoom-bar')) return;
      const bar = document.createElement('div');
      bar.className = 'zoom-bar';
      bar.style.cssText = 'display:flex;gap:6px;justify-content:flex-end;margin-bottom:6px';
      [['Zoom in', () => zoom(el, 1.5)], ['Zoom out', () => zoom(el, 1 / 1.5)], ['Reset', () => zoom(el, 0)]]
        .forEach(([label, action]) => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'button button--secondary button--sm';
          button.textContent = label;
          button.addEventListener('click', action);
          bar.appendChild(button);
        });
      el.before(bar);
    });
  };
  new MutationObserver(addButtons).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('mousedown', (e) => {
    const el = box(e);
    if (!el?.dataset.zoom || e.button !== 0) return;
    e.preventDefault();
    const move = (m) => {
      el.scrollLeft -= m.movementX;
      el.scrollTop -= m.movementY;
    };
    const up = () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    };
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
  });
  document.addEventListener('dblclick', (e) => {
    const el = box(e);
    const svg = el?.querySelector('svg');
    if (el?.dataset.zoom && svg) reset(el, svg);
  });
}
