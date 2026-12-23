const daftar = document.querySelector('#daftar');
const jumlah = document.querySelector('#jumlah');
const todos = [
  { id: 't1', teks: 'Belajar DOM', selesai: false },
  { id: 't2', teks: 'Belajar HTML', selesai: true },
];

function render() {
  const item = todos.map((todo) => {
    const li = document.createElement('li');
    li.dataset.id = todo.id;
    li.textContent = todo.teks;
    li.classList.toggle('is-done', todo.selesai);
    return li;
  });

  daftar.replaceChildren(...item);
  jumlah.textContent = `Jumlah tugas : ${todos.length}`;
}

render();

todos.push({ id: 't3', teks: 'Belajar CSS', selesai: false });

render();
