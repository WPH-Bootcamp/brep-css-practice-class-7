const judul = document.getElementById('judul');
const daftar = document.querySelector('#daftar');
const hasilAwal = document.querySelectorAll('.tugas').length;

judul.textContent = 'Daftar Belajar Javascript';
const baru = document.createElement('li');
baru.classList.add('tugas');
baru.innerHTML = '<strong>DOM</strong>';
daftar.append(baru);

const jumlahSekarang = daftar.querySelectorAll('.tugas').length;
document.querySelector('#ringkasan').textContent =
  `Tugas Awal : ${hasilAwal}, Sekarang: ${jumlahSekarang}`;
