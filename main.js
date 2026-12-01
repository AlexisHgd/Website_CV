// Langue (EN/FR), menu mobile, aperçu des designs, sommaire actif et formulaire de contact.
const root = document.documentElement;
const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* stockage indisponible */ } },
};
const t = (en, fr) => (root.lang === 'fr' ? fr : en);

/* ---------- Langue ----------
   Texte : <span lang="en">…</span><span lang="fr">…</span> (le CSS masque l'autre langue).
   Attributs / <option> : data-i18n='{"text":["EN","FR"],"aria-label":["EN","FR"]}' */
function setLang(lang) {
    root.lang = root.dataset.lang = lang;
    store.set('lang', lang);
    document.title = root.dataset['title' + (lang === 'fr' ? 'Fr' : 'En')] || document.title;
    document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.setLang === lang));
    const i = lang === 'fr' ? 1 : 0;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        for (const [attr, pair] of Object.entries(JSON.parse(el.dataset.i18n))) {
            if (attr === 'text') el.textContent = pair[i]; else el.setAttribute(attr, pair[i]);
        }
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}
document.querySelectorAll('[data-set-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.setLang)));
setLang(root.dataset.lang || 'en');

/* ---------- Menu mobile ---------- */
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
if (toggle && links) {
    toggle.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open);
    });
    links.addEventListener('click', e => {
        if (e.target.closest('a')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
    });
}

/* ---------- Aperçu des designs (temporaire : ?design=lab|paper|field) ---------- */
const designParam = new URLSearchParams(location.search).get('design');
if (designParam) store.set('design', designParam);
if (store.get('design')) {
    const picker = document.createElement('label');
    picker.className = 'design-picker';
    picker.innerHTML = 'Design <select><option>lab</option><option>paper</option><option>field</option></select>';
    const sel = picker.querySelector('select');
    sel.value = root.dataset.design;
    sel.addEventListener('change', () => { root.dataset.design = sel.value; store.set('design', sel.value); });
    document.body.append(picker);
}

/* ---------- Sommaire : surligne la section visible ---------- */
const tocLinks = document.querySelectorAll('.toc a[href^="#"]');
if (tocLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map([...tocLinks].map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            tocLinks.forEach(a => a.classList.remove('active'));
            byId.get(e.target.id)?.classList.add('active');
        });
    }, { rootMargin: '-20% 0px -70% 0px' });
    byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

/* ---------- Formulaire de contact ----------
   data-endpoint (ex. Formspree) → envoi en AJAX ; sinon ouverture du client mail vers data-email. */
const form = document.getElementById('contact-form');
if (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', async e => {
        e.preventDefault();
        if (form.website.value) return; // pot de miel anti-spam
        if (!form.checkValidity()) {
            status.textContent = t('Please fill in all fields with a valid email.', 'Merci de remplir tous les champs avec un email valide.');
            form.querySelector(':invalid')?.focus();
            return;
        }
        const data = new FormData(form);
        if (!form.dataset.endpoint) {
            const subject = `[${data.get('topic')}] ${data.get('name')}`;
            const body = `${data.get('message')}\n\n— ${data.get('name')} <${data.get('email')}>`;
            location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            return;
        }
        status.textContent = t('Sending…', 'Envoi…');
        try {
            const res = await fetch(form.dataset.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
            if (!res.ok) throw new Error(res.status);
            form.reset();
            status.textContent = t('Thanks! I will get back to you soon.', 'Merci ! Je vous réponds rapidement.');
        } catch {
            status.textContent = t('Something went wrong — please try again later.', 'Une erreur est survenue — réessayez plus tard.');
        }
    });
}
