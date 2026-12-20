const nav = document.getElementById('mainNav');
document.getElementById('menuToggle').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-category]').forEach(link => {
  link.addEventListener('click', () => {
    const category = link.dataset.category;
    document.getElementById('category').value = category;
  });
});

const form = document.getElementById('requestForm');
const status = document.getElementById('formStatus');

// Set this to an email address you control before publishing.
// The form opens an email draft; it does not silently upload or store messages.
const SUPPORT_EMAIL = 'REPLACE_WITH_YOUR_SUPPORT_EMAIL';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (SUPPORT_EMAIL === 'REPLACE_WITH_YOUR_SUPPORT_EMAIL') {
    status.textContent = 'Setup needed: add your support email in script.js (SUPPORT_EMAIL), then try again.';
    return;
  }
  const data = new FormData(form);
  const subject = `[NBA-HUB Support] ${data.get('category')} — ${data.get('website')}`;
  const body = [
    `Name: ${data.get('name') || 'Not provided'}`,
    `Reply email: ${data.get('email') || 'Not provided'}`,
    `Request type: ${data.get('category')}`,
    `Website: ${data.get('website')}`,
    '',
    'Message:',
    data.get('message')
  ].join('\n');
  const mailto = `mailto:${encodeURIComponent(SUPPORT_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Opening your email app so you can review and send the request…';
  window.location.href = mailto;
});
