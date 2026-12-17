// Recupera l'ultimo numero salvato oppure parte da 0
let conteggio = Number(localStorage.getItem('mioConteggio')) || 0;

const display = document.getElementById('numero');
const btnAggiungi = document.getElementById('btn-aggiungi');
const btnAzzera = document.getElementById('btn-azzera');

// Mostra il valore iniziale
display.textContent = conteggio;

// Aumenta di 1 al click
btnAggiungi.addEventListener('click', () => {
  conteggio++;
  aggiornaSchermo();
});

// Azzera il contatore
btnAzzera.addEventListener('click', () => {
  conteggio = 0;
  aggiornaSchermo();
});

function aggiornaSchermo() {
  display.textContent = conteggio;
  localStorage.setItem('mioConteggio', conteggio);
}
