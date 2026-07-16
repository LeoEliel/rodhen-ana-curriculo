(() => {
  const PRINT_LABEL = { pt: 'Baixar PDF', en: 'Download PDF' };

  const body = document.body;
  const btnPT = document.getElementById('btn-lang-pt');
  const btnEN = document.getElementById('btn-lang-en');
  const printLabel = document.getElementById('print-label');
  const btnPrint = document.getElementById('btn-print');

  function setLang(lang) {
    body.classList.toggle('lang-pt', lang === 'pt');
    body.classList.toggle('lang-en', lang === 'en');
    btnPT.classList.toggle('is-active', lang === 'pt');
    btnEN.classList.toggle('is-active', lang === 'en');
    printLabel.textContent = PRINT_LABEL[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }

  btnPT.addEventListener('click', () => setLang('pt'));
  btnEN.addEventListener('click', () => setLang('en'));
  btnPrint.addEventListener('click', () => window.print());

  setLang('pt');
})();
