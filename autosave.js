(function () {
  const KEY = 'lernportal_state_' + location.pathname;

  function saveState() {
    const state = {};
    document.querySelectorAll('input, textarea, select').forEach((el, idx) => {
      const id = el.id || el.name || ('idx_' + idx);
      state[id] = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value;
    });
    localStorage.setItem(KEY, JSON.stringify(state));
  }

  function restoreState() {
    let state = {};
    try { state = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return; }
    document.querySelectorAll('input, textarea, select').forEach((el, idx) => {
      const id = el.id || el.name || ('idx_' + idx);
      if (!(id in state)) return;
      if (el.type === 'checkbox' || el.type === 'radio') {
        if (el.checked !== state[id]) {
          el.checked = state[id];
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else {
        el.value = state[id];
        el.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    restoreState();
    document.addEventListener('change', saveState, true);
    document.addEventListener('input', saveState, true);
  });
})();
