const form = document.querySelector('form');
const message = form.elements.message;
message.addEventListener('input', () => message.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const body = message.value.trim();
  if (!body) {
    message.setCustomValidity(document.documentElement.lang === 'ru' ? 'Введите текст сообщения.' : 'Enter a message.');
    message.reportValidity();
    return;
  }
  location.href = form.action + '?subject=' + encodeURIComponent(form.dataset.subject) + '&body=' + encodeURIComponent(body);
});
