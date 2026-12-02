
(() => {
  const dialog = document.getElementById('figure-dialog');
  const dialogImage = document.getElementById('dialog-image');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogCaption = document.getElementById('dialog-caption');
  let opener;
  document.querySelectorAll('.figure-open').forEach(button => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      opener = button;
      dialogImage.src = image.currentSrc || image.src;
      dialogImage.alt = image.alt;
      dialogTitle.textContent = button.dataset.title || image.alt;
      dialogCaption.textContent = image.alt;
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
  document.querySelectorAll('[data-sample]').forEach(button => {
    button.addEventListener('click', () => {
      const group = button.closest('[data-gallery]');
      group.querySelectorAll('[data-sample]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      group.querySelectorAll('[data-method]').forEach(image => {
        image.src = './assets/' + button.dataset.sample + '-' + image.dataset.method + '.png';
        image.alt = button.dataset.label + ': ' + image.dataset.description;
        image.closest('.figure-open').setAttribute('aria-label', 'Enlarge ' + image.alt);
        image.closest('.figure-open').dataset.title = image.alt;
      });
      const name = group.querySelector('[data-current-sample]');
      if (name) name.textContent = button.dataset.label;
    });
  });
})();
