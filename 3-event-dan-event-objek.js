const form = document.querySelector('#form');
const tambah = document.querySelector('#tambah');
const hasil = document.querySelector('#hasil');

tambah.addEventListener('click', (event) => {
  console.log(event.target.tagName, event.currentTarget.tagName);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  hasil.textContent = document.querySelector('#nama').value;
});
