// Before/after sliders
for (const box of document.querySelectorAll<HTMLElement>('[data-compare]')) {
  const range = box.querySelector<HTMLInputElement>('input[type="range"]');
  if (!range) continue;
  const update = () => {
    // The range value is the divider position: "before" on its left, "after" on its right.
    const pos = range.valueAsNumber;
    box.style.setProperty('--pos', `${pos}%`);
    range.setAttribute('aria-valuetext', (box.dataset.valueText ?? '{n}%').replace('{n}', String(100 - pos)));
  };
  range.addEventListener('input', update);
  update();
}

// Mobile menu: close after choosing a link, on Escape, or on an outside click
const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
if (menu) {
  menu.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) menu.open = false;
  });
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target as Node)) menu.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary')?.focus();
    }
  });
}

// DEMO quote form: nothing is ever sent or stored.
const form = document.querySelector<HTMLFormElement>('[data-demo-form]');
if (form) {
  const result = form.querySelector<HTMLElement>('[data-result]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!result) return;
    const name = String(new FormData(form).get('name') ?? '').trim();
    const thanks = name ? (form.dataset.thanks ?? '').replace('{name}', () => name) : '';
    // textContent only: visitor input is never parsed as HTML.
    result.textContent = `${thanks} ${form.dataset.resultText ?? ''}`.trim();
    result.hidden = false;
    form.reset();
    result.scrollIntoView({ block: 'nearest' });
  });
  // The button ships disabled so the form can't submit before this handler exists.
  if (button) button.disabled = false;
}
