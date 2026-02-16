let prezzoAlKm = 0.21;

let form = document.getElementById('ticket-form');
let kmInput = document.getElementById('km');
let etaInput = document.getElementById('eta');
let resultBox = document.getElementById('result');
let summaryText = document.getElementById('summary');
let discountText = document.getElementById('discount');
let priceText = document.getElementById('price');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  let km = Number(kmInput.value);
  let eta = Number(etaInput.value);

  if (km <= 0 || eta <= 0 || isNaN(km) || isNaN(eta)) {
    alert('Inserisci valori validi per chilometri ed età.');
    return;
  }

  let prezzoBase = km * prezzoAlKm;
  let prezzoFinale = prezzoBase;
  let tipoSconto = 'Nessuno sconto applicato';

  if (eta < 18) {
    prezzoFinale = prezzoBase - (prezzoBase * 20 / 100);
    tipoSconto = 'Sconto minorenni: 20%';
  } else if (eta > 65) {
    prezzoFinale = prezzoBase - (prezzoBase * 40 / 100);
    tipoSconto = 'Sconto over 65: 40%';
  }

  let prezzoFormattato = prezzoFinale.toFixed(2);

  summaryText.textContent = 'Distanza: ' + km + ' km | Età: ' + eta + ' anni';
  discountText.textContent = tipoSconto;
  priceText.textContent = 'Prezzo finale: ' + prezzoFormattato + ' €';

  resultBox.classList.remove('hidden');

  console.log('--- RISULTATO BIGLIETTO ---');
  console.log('Chilometri:', km);
  console.log('Età:', eta);
  console.log('Prezzo base:', prezzoBase.toFixed(2) + ' €');
  console.log('Sconto:', tipoSconto);
  console.log('Prezzo finale:', prezzoFormattato + ' €');
});


