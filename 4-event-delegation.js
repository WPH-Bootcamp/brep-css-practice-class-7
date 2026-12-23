const daftar = document.querySelector('#daftar');

daftar.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const tombol = event.target.closest('button[data-action]');
  if (!tombol || !daftar.contains(tombol)) {
    return;
  }

  const baris = tombol.closest('li[data-id]');
  if (!baris || !daftar.contains(baris)) {
    return;
  }

  console.log(tombol.dataset.action, baris.dataset.id);
});

const barisBaru = document.createElement('li');
barisBaru.dataset.id = 't2';

const tombolBaru = document.createElement('button');
tombolBaru.type = 'button';
tombolBaru.dataset.action = 'hapus';
tombolBaru.textContent = 'Hapus CSS';
barisBaru.append(tombolBaru);
daftar.append(barisBaru);
