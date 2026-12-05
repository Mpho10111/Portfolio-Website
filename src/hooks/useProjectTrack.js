import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

// Recycle visual flex order only after a panel leaves the viewport.
// DOM order stays stable so keyboard navigation remains finite and predictable.
// No cloned controls, duplicate focus targets, or synchronised gallery copies.
export default function useProjectTrack(paused, count) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [start, setStart] = useState(0);
  const motion = useRef({ offset: 0, stride: 0, paused: true, visible: false, drag: null, dragged: false, manual: null });

  useEffect(() => { motion.current.paused = paused; }, [paused]);
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const state = motion.current;
    let frame;
    let last;
    const measure = () => {
      const panel = track.firstElementChild;
      if (!panel) return;
      const stride = panel.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap);
      if (stride !== state.stride) {
        state.offset = state.stride ? state.offset * stride / state.stride : 0;
        state.stride = stride;
        state.manual = null;
        track.style.transform = `translate3d(${-state.offset}px,0,0)`;
      }
    };
    const resize = new ResizeObserver(measure);
    resize.observe(viewport);
    const visible = new IntersectionObserver(([entry]) => { state.visible = entry.isIntersecting; }, { threshold: 0 });
    visible.observe(viewport);
    const tick = now => {
      const delta = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (state.manual) {
        const progress = Math.min((now - state.manual.time) / 500, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        state.offset = state.manual.from + (state.manual.to - state.manual.from) * eased;
        if (progress === 1) state.manual = null;
      } else if (!state.paused && !state.drag && state.visible && !document.hidden) {
        state.offset += delta * .014;
      }
      if (state.stride) {
        while (state.offset >= state.stride) {
          state.offset -= state.stride;
          if (state.manual) { state.manual.from -= state.stride; state.manual.to -= state.stride; }
          flushSync(() => setStart(value => (value + 1) % count));
        }
        while (state.offset < 0) {
          state.offset += state.stride;
          if (state.manual) { state.manual.from += state.stride; state.manual.to += state.stride; }
          flushSync(() => setStart(value => (value + count - 1) % count));
        }
      }
      track.style.transform = `translate3d(${-state.offset}px,0,0)`;
      frame = requestAnimationFrame(tick);
    };
    measure();
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); visible.disconnect(); };
  }, [count]);

  const move = (direction, reducedMotion) => {
    const state = motion.current;
    const amount = direction * state.stride;
    if (reducedMotion) { state.offset += amount; state.manual = null; }
    else state.manual = { from: state.offset, to: state.offset + amount, time: performance.now() };
  };
  const reveal = event => {
    const panel = event.target.closest('.work-panel');
    if (!panel || !event.target.matches(':focus-visible')) return;
    requestAnimationFrame(() => {
      const viewport = viewportRef.current;
      viewport.scrollLeft = 0;
      const bounds = panel.getBoundingClientRect();
      const visible = viewport.getBoundingClientRect();
      if (bounds.left < visible.left + 8 || bounds.right > visible.right - 8) {
        motion.current.offset += bounds.left - visible.left - parseFloat(getComputedStyle(trackRef.current).marginLeft);
        motion.current.manual = null;
      }
    });
  };
  const pointerDown = event => {
    if (event.button !== 0) return;
    motion.current.dragged = false;
    motion.current.drag = { x: event.clientX, y: event.clientY, last: event.clientX, active: false };
    motion.current.manual = null;
  };
  const pointerMove = event => {
    const state = motion.current;
    const drag = state.drag;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.active && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      drag.active = true;
      state.dragged = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (drag.active) {
      state.offset -= event.clientX - drag.last;
      event.preventDefault();
    }
    drag.last = event.clientX;
  };
  const pointerEnd = () => { motion.current.drag = null; };
  const clickCapture = event => {
    if (motion.current.dragged) { event.preventDefault(); event.stopPropagation(); motion.current.dragged = false; }
  };
  return { viewportRef, trackRef, start, move, reveal, pointerDown, pointerMove, pointerEnd, clickCapture };
}
