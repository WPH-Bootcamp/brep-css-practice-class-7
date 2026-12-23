const tugas = document.querySelector('#tugas');
const tombol = document.querySelector('#status');

const selesai = true;

tugas.classList.toggle('is-done', selesai);
tombol.setAttribute('aria-pressed', String(selesai));

console.log(tugas.dataset.taskId, typeof tugas.dataset.taskId);
console.log(tombol.getAttribute('aria-pressed'));
