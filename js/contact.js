/* Enquiry form: validation, file checks, submission or WhatsApp hand-off.
   TO CONNECT A BACKEND: set ENDPOINT to a URL that accepts a multipart/form-data POST
   and answers with a 2xx status only when the enquiry has been stored or sent.
   The server MUST repeat every check below and keep uploads outside the public web root. */
(() => {
  const ENDPOINT = '';
  const WHATSAPP = 'https://wa.me/9779851163675';
  const MAX_FILES = 5, MAX_BYTES = 10 * 1024 * 1024;
  const TYPES = ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'dwg', 'dxf'];

  const form = document.getElementById('enquiry');
  if (!form) return;
  const result = document.querySelector('.result');
  const summary = form.querySelector('.summary');
  const button = form.querySelector('button[type="submit"]');
  const fileInput = form.elements.files;
  const fileList = form.querySelector('.file-list');
  const required = ['name', 'phone', 'email', 'type', 'location', 'description'];

  if (ENDPOINT) {
    button.textContent = 'Send enquiry';
    form.querySelector('[data-mode-note]').textContent = 'We use these details only to respond to your enquiry.';
  }
  const preset = new URLSearchParams(location.search).get('type');
  if (preset && [...form.elements.type.options].some(o => o.value === preset)) form.elements.type.value = preset;

  const size = b => b < 1048576 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1048576).toFixed(1)} MB`;

  function check(name) {
    const field = form.elements[name];
    let message = '';
    if (name === 'files') {
      const files = [...field.files];
      const bad = files.find(f => !TYPES.includes(f.name.split('.').pop().toLowerCase()));
      const big = files.find(f => f.size > MAX_BYTES);
      if (files.length > MAX_FILES) message = `Choose no more than ${MAX_FILES} files.`;
      else if (bad) message = `"${bad.name}" is not an accepted file type.`;
      else if (big) message = `"${big.name}" is larger than 10 MB.`;
    } else {
      const v = field.value.trim();
      const empty = { name: 'Enter your full name.', phone: 'Enter a phone number we can reach you on.', email: 'Enter your email address.', type: 'Choose a project type.', location: 'Enter the project location.', description: 'Describe your project briefly.' };
      if (required.includes(name) && !v) message = empty[name];
      else if (name === 'phone' && v && !(/^\+?[\d\s\-()]+$/.test(v) && v.replace(/\D/g, '').length >= 7 && v.replace(/\D/g, '').length <= 15)) message = 'Use digits only, for example 98XXXXXXXX.';
      else if (name === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) message = 'Check the email address, for example name@example.com.';
      else if (name === 'description' && v && v.length < 15) message = 'Add a little more detail (at least 15 characters).';
    }
    document.getElementById(`${name}-err`).textContent = message;
    field.setAttribute('aria-invalid', String(!!message));
    const ids = [document.getElementById(`${name}-hint`) && `${name}-hint`, message && `${name}-err`].filter(Boolean);
    ids.length ? field.setAttribute('aria-describedby', ids.join(' ')) : field.removeAttribute('aria-describedby');
    return !message;
  }

  [...required, 'budget'].forEach(name => {
    const field = form.elements[name];
    if (name === 'budget') return;
    field.addEventListener('blur', () => { if (field.value) check(name); });
    field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') check(name); });
  });
  fileInput.addEventListener('change', () => {
    check('files');
    fileList.replaceChildren(...[...fileInput.files].map(f => {
      const li = document.createElement('li');
      li.textContent = `${f.name} (${size(f.size)})`;
      return li;
    }));
  });

  function message() {
    const e = form.elements;
    const lines = ['Hello Kathaa Architect, I would like to start a project.', '',
      `Name: ${e.name.value.trim()}`, `Phone: ${e.phone.value.trim()}`, `Email: ${e.email.value.trim()}`,
      `Project type: ${e.type.options[e.type.selectedIndex].text}`, `Location: ${e.location.value.trim()}`];
    if (e.budget.value.trim()) lines.push(`Budget range: ${e.budget.value.trim()}`);
    lines.push('', e.description.value.trim());
    return lines.join('\n');
  }

  function panel(title, text) {
    result.replaceChildren();
    const h = document.createElement('h2'); h.textContent = title;
    const p = document.createElement('p'); p.textContent = text;
    result.append(h, p);
    form.hidden = true;
    result.hidden = false;
    result.focus();
  }

  function whatsappHandoff() {
    const hasFiles = fileInput.files.length > 0;
    panel('One more step: send it on WhatsApp',
      'Your enquiry has not been sent yet. Open WhatsApp with your details filled in, then press send there.' +
      (hasFiles ? ' Files cannot be carried over, so attach them in the WhatsApp chat.' : ''));
    const full = message();
    // Very long links can fail to open, so trim the prefilled text and keep the full copy on screen.
    const short = full.length > 1500 ? `${full.slice(0, 1500)}…` : full;
    const pre = document.createElement('pre'); pre.textContent = full;
    const actions = document.createElement('p'); actions.className = 'actions';
    const open = document.createElement('a');
    open.className = 'btn btn-solid'; open.target = '_blank'; open.rel = 'noopener';
    open.href = `${WHATSAPP}?text=${encodeURIComponent(short)}`; open.textContent = 'Open WhatsApp';
    const copy = document.createElement('button');
    copy.type = 'button'; copy.className = 'btn btn-line'; copy.textContent = 'Copy text';
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(full); copy.textContent = 'Copied'; }
      catch { copy.textContent = 'Select the text above to copy'; }
    });
    const edit = document.createElement('button');
    edit.type = 'button'; edit.className = 'link'; edit.textContent = 'Edit details';
    edit.style.cssText = 'border:0;background-color:transparent;cursor:pointer;color:inherit;font-family:inherit';
    edit.addEventListener('click', () => { result.hidden = true; form.hidden = false; form.elements.name.focus(); });
    actions.append(open, copy, edit);
    result.append(pre, actions);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (form.elements.company_website.value) return; // spam trap
    const invalid = [...required, 'files'].filter(n => !check(n));
    summary.hidden = !invalid.length;
    if (invalid.length) {
      summary.textContent = `Please correct ${invalid.length} ${invalid.length === 1 ? 'field' : 'fields'} below.`;
      form.elements[invalid[0]].focus();
      return;
    }
    if (!ENDPOINT) { whatsappHandoff(); return; }

    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const body = new FormData(form);
      const response = await fetch(ENDPOINT, { method: 'POST', body, headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(60000) });
      if (!response.ok) throw new Error(response.status);
      panel('Enquiry sent', 'Thank you. We have received your project details.');
      form.reset(); fileList.replaceChildren();
    } catch {
      summary.hidden = false;
      summary.textContent = 'The enquiry could not be sent. Check your connection and try again, or call 9851163675.';
      summary.focus();
    } finally {
      button.disabled = false;
      button.textContent = 'Send enquiry';
    }
  });
})();
