const form = document.getElementById('expense-form');
const tableBody = document.querySelector('#expenses-table tbody');
const totalEl = document.getElementById('total');
const filterEl = document.getElementById('filter');

let expenses = [];

function calcTotal(list) {
  const sum = list.reduce((acc, e) => acc + Number(e.amount), 0);
  totalEl.textContent = sum.toFixed(2);
}

function renderExpenses(list) {
  tableBody.innerHTML = '';
  list.forEach(exp => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${exp.title}</td>
      <td>${Number(exp.amount).toFixed(2)}</td>
      <td>${exp.category}</td>
      <td>${exp.date || ''}</td>
      <td><button data-id="${exp.id}" class="delete-btn">Delete</button></td>
    `;
    tableBody.appendChild(tr);
  });
  calcTotal(list);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const amount = document.getElementById('amount').value;
  const category = document.getElementById('category').value;
  const date = document.getElementById('date').value;

  if (!title || !amount || Number(amount) <= 0) {
    alert('Please enter the address and a valid amount...');
    return;
  }

  const newExpense = { id: Date.now(), title, amount: Number(amount), category, date };
  expenses = [...expenses, newExpense];
  form.reset();
  applyFilterAndRender();
});

tableBody.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const id = Number(e.target.dataset.id);
    expenses = expenses.filter(x => x.id !== id);
    applyFilterAndRender();
  }
});

filterEl.addEventListener('change', applyFilterAndRender);

function applyFilterAndRender() {
  const sel = filterEl.value;
  const filtered = sel === 'All' ? expenses : expenses.filter(x => x.category === sel);
  renderExpenses(filtered);
}

applyFilterAndRender();