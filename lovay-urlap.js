(() => {
  'use strict';
  const privacyURL = new URL('privacy.html', document.currentScript.src).href;
  const style = document.createElement('style');
  style.textContent = `
    /* Match the homepage's inherited defaults on either host page. */
    .offer-modal-overlay { font: 16px/normal 'Inter Tight', sans-serif; color-scheme: dark; }
    .offer-modal-overlay, .offer-modal-overlay * { box-sizing: border-box; }
    .offer-modal-overlay [hidden] { display: none !important; }
    :where(.offer-modal-overlay) h3 { letter-spacing: normal; text-wrap: wrap; }
    :where(.offer-modal-overlay) p { text-wrap: wrap; }
    :where(.offer-modal-overlay) button { font: revert; }
    :where(.offer-modal-overlay) label { font: inherit; }
    :where(.offer-modal-overlay) a { color: inherit; text-decoration: none; text-underline-offset: auto; -webkit-tap-highlight-color: transparent; }
    :where(.offer-modal-overlay) a:focus-visible { outline: 2px solid #E8C383; outline-offset: 6px; }
    /* Task E: discovery-call / pilot / project modals. */
    .offer-modal-overlay { position: fixed; inset: 0; z-index: 20; display: flex; align-items: center; justify-content: center; padding: 24px; background: rgba(1, 26, 21, .76); backdrop-filter: blur(3px); }
    .offer-modal-overlay[hidden] { display: none; }
    .offer-modal { position: relative; width: min(560px, 100%); max-height: calc(100vh - 48px); overflow-y: auto; border-radius: 20px; padding: 40px 40px 34px; background: #FDF4EA; color: #013329; box-shadow: 0 30px 80px #000a; display: flex; flex-direction: column; }
    .offer-modal-close { position: absolute; top: 18px; right: 18px; width: 36px; height: 36px; border-radius: 50%; border: 1px solid #01332933; background: transparent; color: #013329; font-size: 18px; line-height: 1; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    .offer-modal-close:focus-visible { outline: 2px solid #013329; outline-offset: 2px; }
    .offer-modal-kicker { font: 500 11px/1 'Inter Tight', sans-serif; letter-spacing: .16em; text-transform: uppercase; color: #0F5241; margin: 0 0 10px; }
    .offer-modal h3 { font: 400 32px/1.1 'Fraunces', serif; margin: 0 0 14px; }
    .offer-modal-intro { font-size: 15px; line-height: 1.5; opacity: .8; margin: 0 0 22px; }
    .offer-field { display: block; margin-bottom: 16px; }
    .offer-field span { display: block; font: 500 12px/1 'Inter Tight', sans-serif; letter-spacing: .06em; margin-bottom: 6px; }
    .offer-field input, .offer-field select, .offer-field textarea { width: 100%; font: 400 15px/1.4 'Inter Tight', sans-serif; padding: 11px 13px; border-radius: 10px; border: 1px solid #01332940; background: #fffdf8; color: #013329; }
    .offer-field textarea { min-height: 84px; resize: vertical; }
    .offer-field input:focus-visible, .offer-field select:focus-visible, .offer-field textarea:focus-visible { outline: 2px solid #0F5241; outline-offset: 1px; }
    .offer-submit { display: inline-flex; align-items: center; margin-top: 8px; font: 500 15px/1 'Inter Tight', sans-serif; padding: 13px 22px; border-radius: 99px; border: 0; background: #0F5241; color: #FDEFD5; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    .offer-submit:focus-visible { outline: 2px solid #013329; outline-offset: 2px; }
    #offer-modal-body { display: flex; flex-direction: column; flex: 1; min-height: 0; }
    .offer-submit:disabled { opacity: .65; cursor: default; }
    .offer-field [aria-invalid="true"] { border-color: #9b2c1f; }
    .offer-error { margin: -10px 0 16px; font-size: 13px; line-height: 1.4; color: #9b2c1f; }
    .offer-fail { margin: 0 0 14px; font-size: 14px; line-height: 1.5; color: #9b2c1f; }
    .offer-fail:empty { display: none; }
    .offer-fail a { text-decoration: underline; }
    .offer-privacy { margin: 14px 0 0; font-size: 12px; line-height: 1.5; opacity: .85; }
    .offer-privacy a { text-decoration: underline; text-underline-offset: 2px; }
    .offer-privacy a:focus-visible { outline: 2px solid #013329; outline-offset: 2px; }
    .offer-hp { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    /* Task Q: the thank-you panel. The bead comes to rest on still water. */
    .offer-modal.is-thanks { width: min(500px, 100%); padding: 56px 48px 50px; }
    .offer-modal.is-thanks #offer-modal-body { flex: 1 0 auto; min-height: auto; }
    .offer-thanks { text-align: center; margin: auto; width: 100%; max-width: 360px; }
    .offer-bead { position: relative; width: 140px; height: 62px; margin: 0 auto 30px; }
    .offer-bead i, .offer-bead b { position: absolute; left: 50%; display: block; border-radius: 50%; }
    .offer-bead b { top: 8px; width: 30px; height: 30px; margin-left: -15px; background: radial-gradient(circle at 34% 28%, #fffef0 4%, #ffe8b6 35%, #dbab55 84%, #b98a3c); box-shadow: 0 0 22px 6px #e6b45a4d, 0 6px 10px -3px #0F5241aa; animation: bead-settle 1.1s cubic-bezier(.3,.7,.3,1) both; }
    .offer-bead i { top: 39px; border: 1px solid #b98232; transform: translate(-50%, -50%); animation: bead-ripple 1.4s cubic-bezier(.2,.6,.3,1) .55s both; }
    .offer-bead i:nth-of-type(1) { width: 62px; height: 14px; opacity: .6; }
    .offer-bead i:nth-of-type(2) { width: 100px; height: 26px; opacity: .34; animation-delay: .68s; }
    .offer-bead i:nth-of-type(3) { width: 138px; height: 40px; opacity: .16; animation-delay: .81s; }
    @keyframes bead-settle { 0% { opacity: 0; transform: translateY(-22px); } 55% { opacity: 1; transform: translateY(3px); } 78% { transform: translateY(-1px); } 100% { opacity: 1; transform: none; } }
    @keyframes bead-ripple { from { opacity: 0; transform: translate(-50%, -50%) scale(.45); } }
    .offer-modal .offer-thanks h3 { font-size: 38px; line-height: 1.05; margin: 0 0 16px; text-wrap: balance; }
    .offer-thanks h3:focus { outline: none; }
    .offer-thanks-text { margin: 0 auto; max-width: 34ch; font-size: 15px; line-height: 1.5; opacity: .85; text-wrap: balance; }
    .offer-thanks-sent { margin: 12px auto 0; max-width: 40ch; font-size: 13px; line-height: 1.5; opacity: .7; text-wrap: balance; }
    .offer-signature { margin: 22px 0 8px; font: italic 400 18px/1.5 'Inter Tight', sans-serif; color: #0F5241; }
    .offer-back { margin-top: 20px; font: 500 15px/1 'Inter Tight', sans-serif; padding: 13px 22px; border-radius: 99px; border: 0; background: #0F5241; color: #FDEFD5; cursor: pointer; -webkit-tap-highlight-color: transparent; }
    .offer-back:focus-visible { outline: 2px solid #013329; outline-offset: 3px; }
    @media (prefers-reduced-motion: reduce) { .offer-bead i, .offer-bead b { animation: none; } }
    @media (max-height: 640px) {
      .offer-bead { margin-bottom: 20px; }
      .offer-signature { margin: 16px 0 0; }
    }
    @media (max-width: 600px) {
      .offer-modal-overlay { padding: 0; align-items: stretch; }
      .offer-modal { width: 100%; max-width: none; max-height: none; height: 100%; border-radius: 0; padding: 28px 22px 30px; }
      .offer-modal.is-thanks { width: 100%; padding: 56px 28px; }
      .offer-modal .offer-thanks h3 { font-size: 30px; }
    }
    html.offer-modal-open { overflow: hidden; }
    .offer-modal-overlay { z-index: 21; }
`;
  document.body.appendChild(style);
  document.body.insertAdjacentHTML('beforeend', `
  <div class="offer-modal-overlay" id="offer-modal-overlay" hidden>
    <div class="offer-modal" role="dialog" aria-modal="true" aria-labelledby="offer-modal-title" id="offer-modal">
      <button type="button" class="offer-modal-close" id="offer-modal-close" aria-label="Close">✕</button>
      <div id="offer-modal-body"></div>
    </div>
  </div>
`);
      const overlay = document.getElementById('offer-modal-overlay');
      const modal = document.getElementById('offer-modal');
      const modalBody = document.getElementById('offer-modal-body');
      const closeBtn = document.getElementById('offer-modal-close');
      let lastFocused = null;

      // Google Apps Script web app URL (see urlap/). While empty, sending shows the
      // failure message with the e-mail address: nothing is ever silently lost.
      const SUBMIT_ENDPOINT = 'https://script.google.com/macros/s/AKfycbz-gULLoN3rm3PuZan0Mtgt7N9omw4enyD4sITRssRhPrHfnB6PxG4yv-iL8KO6iQRwiw/exec';
      // Data-protection sentence under the send button; hidden while empty. The
      // [bracketed] words become the link to the privacy page.
      const privacyNote = "I'll only use your details to reply to you and discuss your enquiry. Read the [privacy notice].";
      const SEND_TIMEOUT = 15000;
      const AUTOCOMPLETE = { name:'name', email:'email', brand:'organization', website:'url' };
      // Same limits and e-mail rule as urlap/Code.gs, so the visitor sees the field
      // message instead of a rejected submission.
      const MAX_LENGTH = { name:200, brand:200, email:254 };
      const maxLength = field => MAX_LENGTH[field.name] || (field.type === 'textarea' ? 4000 : 500);
      const EMAIL_PATTERN = /^[^\s@<>(),;:"\\\[\]]+@[^\s@<>(),;:"\\\[\]]+\.[^\s@<>(),;:"\\\[\]]{2,}$/;
      const FAILURE = 'Something went wrong and your message wasn\'t sent. Please try again, or write to me at <a href="mailto:hello@bylovay.com">hello@bylovay.com</a>.';

      const forms = {
        waitlist: {
          kicker: 'Built for You',
          title: 'Join the waitlist',
          intro: "Be the first to know when applications open.",
          privacy: "I'll only use your details to let you know about Built for You and to understand what you need. You can leave the list at any time. Read the [privacy notice].",
          fields: [
            { name: 'name', label: 'Name', type: 'text', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'brand', label: 'Brand / Company', type: 'text', required: true },
            { name: 'wish', label: 'What would you want your own Dixie to help with? (optional)', type: 'textarea' }
          ],
          submitLabel: 'Join the waitlist'
        },
        discovery: {
          kicker: 'Book a discovery call',
          title: 'Book a discovery call',
          intro: 'Bring me one campaign. In 20 minutes, I’ll tell you what I’d keep, what I’d change and where Dixie could help. Free. No commitment.',
          fields: [
            { name: 'name', label: 'Name', type: 'text', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'brand', label: 'Brand / Company', type: 'text', required: true },
            { name: 'website', label: 'Website or social media', type: 'text' },
            { name: 'help', label: 'What do you need help with?', type: 'textarea' },
            { name: 'budget', label: 'Estimated monthly marketing budget', type: 'select', options: ['<€1k', '€1–3k', '€3–10k', '€10k+', 'Not sure yet'] },
            { name: 'start', label: 'When would you like to start?', type: 'select', options: ['ASAP', 'Within 1 month', '1–3 months', 'Just exploring'] }
          ],
          submitLabel: 'Request the call'
        },
        project: {
          kicker: "Let's talk about your project",
          title: 'A short project brief',
          fields: [
            { name: 'name', label: 'Name', type: 'text', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'brand', label: 'Brand / Company', type: 'text', required: true },
            { name: 'product', label: 'Product', type: 'text' },
            { name: 'idea', label: 'What do you have in mind?', type: 'textarea' },
            { name: 'deadline', label: 'Deadline', type: 'text' },
            { name: 'budget', label: 'Budget range', type: 'select', options: ['<€1k', '€1–3k', '€3–10k', '€10k+', 'Not sure yet'] }
          ],
          submitLabel: 'Send project brief'
        }
      };

      function fieldHTML(field, formId) {
        const id = `${formId}-${field.name}`;
        const req = field.required ? ' required' : '';
        const auto = AUTOCOMPLETE[field.name] ? ` autocomplete="${AUTOCOMPLETE[field.name]}"` : '';
        const max = ` maxlength="${maxLength(field)}"`;
        let control;
        if (field.type === 'textarea') control = `<textarea id="${id}" name="${field.name}"${max}${req}></textarea>`;
        else if (field.type === 'select') control = `<select id="${id}" name="${field.name}"${req}><option value="" disabled selected>Choose…</option>${field.options.map(o => `<option value="${o}">${o}</option>`).join('')}</select>`;
        else control = `<input id="${id}" name="${field.name}" type="${field.type}"${max}${auto}${req}>`;
        return `<label class="offer-field" for="${id}"><span>${field.label}</span>${control}</label><p class="offer-error" id="${id}-error" hidden></p>`;
      }

      function problemWith(control) {
        const value = control.value.trim();
        if (control.required && !value) return 'Please fill in this field.';
        if (control.maxLength > 0 && control.value.length > control.maxLength) return `Please keep this under ${control.maxLength} characters.`;
        if (control.type === 'email' && value && !EMAIL_PATTERN.test(value)) return 'Please enter a valid email address.';
        return '';
      }

      function showProblem(control, message) {
        const note = document.getElementById(`${control.id}-error`);
        if (!note) return;
        note.textContent = message;
        note.hidden = !message;
        if (message) {
          control.setAttribute('aria-invalid', 'true');
          control.setAttribute('aria-describedby', note.id);
        } else {
          control.removeAttribute('aria-invalid');
          control.removeAttribute('aria-describedby');
        }
      }

      function newId() {
        if (crypto.randomUUID) return crypto.randomUUID();
        // Plain-http previews have no randomUUID; build the same v4 shape.
        return '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c =>
          (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));
      }

      // Resolves (with the reply) only for an explicit { ok: true }. text/plain avoids a CORS preflight.
      async function send(data) {
        if (!SUBMIT_ENDPOINT) throw new Error('No endpoint');
        const abort = new AbortController();
        const timer = setTimeout(() => abort.abort(), SEND_TIMEOUT);
        try {
          const response = await fetch(SUBMIT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data), signal: abort.signal });
          const result = response.ok ? await response.json() : null;
          if (result?.ok !== true) throw new Error('Not accepted');
          return result;
        } finally {
          clearTimeout(timer);
        }
      }

      const THANKS = {
        waitlist: "You're on the list. I'll write to you when applications open.",
        discovery: "Your request is with me. I'll read it myself and get back to you within two working days.",
        project: "Your brief is with me. I'll read it myself and get back to you within two working days."
      };

      function showThanks(key, confirmed) {
        modal.classList.add('is-thanks');
        modalBody.innerHTML = `
          <div class="offer-thanks">
            <div class="offer-bead" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
            <h3 id="offer-modal-title" tabindex="-1">Got it, thank you.</h3>
            <p class="offer-thanks-text">${THANKS[key]}</p>
            ${confirmed ? '<p class="offer-thanks-sent">A short confirmation is on its way to your inbox.</p>' : ''}
            <p class="offer-signature">Fruzsi</p>
            <button type="button" class="offer-back">Back to the site</button>
          </div>`;
        modalBody.querySelector('.offer-back').addEventListener('click', closeModal);
        modal.scrollTop = 0;
        modalBody.querySelector('h3').focus({ preventScroll: true });
      }

      function bindSubmit(formEl, key, form) {
        // An unchanged resend keeps its id (the script drops duplicates); an edited
        // one gets a new id, or the new version would be dropped.
        let id = '', attempted = '';
        const button = formEl.querySelector('.offer-submit');
        const failure = formEl.querySelector('.offer-fail');
        let sending = false;
        formEl.addEventListener('input', event => {
          const control = event.target;
          if (control.getAttribute('aria-invalid')) showProblem(control, problemWith(control));
        });
        formEl.addEventListener('submit', async event => {
          event.preventDefault();
          if (sending) return;
          let first = null;
          form.fields.forEach(field => {
            const control = formEl.elements.namedItem(field.name);
            const message = problemWith(control);
            showProblem(control, message);
            if (message) first ||= control;
          });
          if (first) { first.focus(); return; }
          sending = true;
          button.disabled = true;
          button.textContent = 'Sending…';
          failure.textContent = '';
          const data = Object.fromEntries(new FormData(formEl).entries());
          Object.assign(data, { _form: key, _hp: data._hp || '', _page: location.origin + location.pathname });
          const content = JSON.stringify(data);
          if (content !== attempted) { id = newId(); attempted = content; }
          data._id = id;
          let result;
          try {
            result = await send(data);
          } catch {
            sending = false;
            button.disabled = false;
            button.textContent = form.submitLabel;
            failure.innerHTML = FAILURE;
            failure.scrollIntoView({ block: 'nearest' });
            return;
          }
          if (!formEl.isConnected) return; // closed or reopened meanwhile
          showThanks(key, result.confirmed === true);
        });
      }

      function openModal(key, trigger) {
        const form = forms[key];
        if (!form) return;
        lastFocused = trigger || document.activeElement;
        modal.classList.remove('is-thanks');
        const formId = `offer-form-${key}`;
        modalBody.innerHTML = `
          <div class="offer-modal-kicker">${form.kicker}</div>
          <h3 id="offer-modal-title">${form.title}</h3>
          ${form.intro ? `<p class="offer-modal-intro">${form.intro}</p>` : ''}
          <form id="${formId}" novalidate>
            ${form.fields.map(f => fieldHTML(f, formId)).join('')}
            <div class="offer-hp" aria-hidden="true"><label>Leave this empty<input type="text" name="_hp" tabindex="-1" autocomplete="off"></label></div>
            <div class="offer-fail" role="alert"></div>
            <button type="submit" class="offer-submit">${form.submitLabel}</button>
            <p class="offer-privacy" hidden></p>
          </form>`;
        const note = modalBody.querySelector('.offer-privacy');
        // Text nodes and one element only: nothing here is parsed as HTML.
        note.replaceChildren(...(form.privacy || privacyNote).split(/\[([^\]]*)\]/).map((part, i) => {
          if (i % 2 === 0) return document.createTextNode(part);
          const link = document.createElement('a');
          link.href = privacyURL;
          link.target = '_blank';
          link.rel = 'noopener';
          link.textContent = part;
          return link;
        }));
        note.hidden = !(form.privacy || privacyNote);
        bindSubmit(document.getElementById(formId), key, form);
        overlay.hidden = false;
        document.documentElement.classList.add('offer-modal-open');
        requestAnimationFrame(() => { modal.querySelector('input, select, textarea')?.focus(); });
      }

      function closeModal() {
        if (overlay.hidden) return;
        overlay.hidden = true;
        modal.classList.remove('is-thanks');
        document.documentElement.classList.remove('offer-modal-open');
        modalBody.innerHTML = '';
        lastFocused?.focus({ preventScroll: true });
      }

      document.querySelectorAll('[data-open-modal]').forEach(button => {
        button.addEventListener('click', event => { event.preventDefault(); openModal(button.dataset.openModal, button); });
      });
      closeBtn.addEventListener('click', closeModal);
      overlay.addEventListener('click', event => { if (event.target === overlay) closeModal(); });
      document.addEventListener('keydown', event => {
        if (overlay.hidden) return;
        if (event.key === 'Escape') { closeModal(); return; }
        if (event.key !== 'Tab') return;
        const focusable = [...modal.querySelectorAll('button, input, select, textarea, a[href]')]
          .filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
        if (!focusable.length) return;
        const firstEl = focusable[0], lastEl = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === firstEl) { event.preventDefault(); lastEl.focus(); }
        else if (!event.shiftKey && document.activeElement === lastEl) { event.preventDefault(); firstEl.focus(); }
      });
})();
