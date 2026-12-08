(() => {
  const form = document.getElementById('packet-form');
  if (!form) return;
  const input = document.getElementById('answer');
  const sample = document.getElementById('sample');
  const result = document.getElementById('result');
  const cases = [[40, 38], [80, 79], [50, 50]];
  let index = 0;
  function showCase() {
    const [sent, received] = cases[index];
    sample.textContent = 'Приклад ' + (index + 1) + ' із ' + cases.length +
      '. Надіслано пакетів — ' + sent + '. Отримано відповідей — ' + received + '.';
    input.value = '';
    result.textContent = '';
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const raw = input.value.trim().replace(/\s*%$/, '').replace(',', '.');
    const value = Number(raw);
    if (!/^\d+(\.\d+)?$/.test(raw) || value > 100) {
      result.textContent = 'Введіть число від 0 до 100. Дробову частину можна відокремити комою або крапкою.';
      return;
    }
    const [sent, received] = cases[index];
    const lost = sent - received;
    const percent = lost * 100 / sent;
    if (value === percent) {
      result.textContent = 'Правильно! Без відповіді залишилося ' + lost + ' із ' + sent +
        '. Розрахунок — (' + sent + ' − ' + received + ') ÷ ' + sent + ' × 100 % = ' +
        percent.toLocaleString('uk-UA') + ' %.';
    } else {
      result.textContent = 'Спробуйте ще раз. Від кількості надісланих пакетів відніміть кількість відповідей. Поділіть різницю на кількість надісланих пакетів і виразіть частку у відсотках.';
    }
  });
  input.addEventListener('input', () => { result.textContent = ''; });
  document.getElementById('another').addEventListener('click', () => {
    index = (index + 1) % cases.length;
    showCase();
    input.focus();
  });
  showCase();
  form.hidden = false;
})();
