// Tiny window-event bus so sections can open the shared dialogs or pre-set the schedule filter.
export const emit = (name, detail) => window.dispatchEvent(new CustomEvent(`tcc:${name}`, { detail }));
export const on = (name, fn) => {
  const h = (e) => fn(e.detail);
  window.addEventListener(`tcc:${name}`, h);
  return () => window.removeEventListener(`tcc:${name}`, h);
};

export const goBook = (filter = 'All') => {
  emit('filter', filter);
  document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
