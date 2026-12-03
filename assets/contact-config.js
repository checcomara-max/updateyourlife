/* Modulo di contatto — unica configurazione del backend.
   Endpoint Formward del modulo di contatto (istruzioni in scripts/contact-form-README.md).
   I campi del modulo non vanno mai inviati a Google Analytics o Google Ads: ci pensa la pagina /grazie/. */
window.UYL_CONTACT = {
  endpoint: 'https://forms.formward.eu/f/d81ca22c-d8ad-482d-a791-cc19adcd0ecf',
  thanksPath: '/grazie/'
};
