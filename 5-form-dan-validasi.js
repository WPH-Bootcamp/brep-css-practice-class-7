const form = document.querySelector('#form');
const judul = document.querySelector('#judul');
const error = document.querySelector('#error');
const hasil = document.querySelector('#hasil');

function cekJudul() {
  const nilai = judul.value.trim();
  const pesan = !nilai
    ? 'Isi nama tugas.'
    : nilai.length > 80
      ? 'Gunakan Maksimal 80 Karakter'
      : '';

  error.textContent = pesan;
  if (pesan) {
    judul.setAttribute('aria-invalid', 'true');
  } else {
    judul.removeAttribute('aria-invalid');
  }

  return !pesan;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!cekJudul()) {
    judul.focus();
    return;
  }

  hasil.textContent = judul.value.trim();
});

judul.addEventListener('input', () => {
  if (judul.hasAttribute('aria-invalid')) {
    cekJudul();
  }
});
