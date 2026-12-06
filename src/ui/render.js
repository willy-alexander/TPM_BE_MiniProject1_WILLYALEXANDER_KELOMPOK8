// Bagian tampilan (DOM)

export const readForm = () => ({
  customer: document.querySelector('#customer').value.trim(),
  item: document.querySelector('#item').value.trim(),
  origin: document.querySelector('#origin').value,
  qty: document.querySelector('#qty').value,
});

export const showErrors = (errors) => {
  document.querySelector('#error-customer').textContent = errors.customer || '';
  document.querySelector('#error-item').textContent = errors.item || '';
  document.querySelector('#error-origin').textContent = errors.origin || '';
  document.querySelector('#error-qty').textContent = errors.qty || '';
};

export const fillForm = (order) => {
  document.querySelector('#customer').value = order.customer;
  document.querySelector('#item').value = order.item;
  document.querySelector('#origin').value = order.origin;
  document.querySelector('#qty').value = order.qty;
  document.querySelector('#submit-btn').textContent = 'Simpan perubahan';
  document.querySelector('#cancel-btn').hidden = false;
};

export const resetForm = () => {
  document.querySelector('#order-form').reset();
  document.querySelector('#submit-btn').textContent = 'Tambah';
  document.querySelector('#cancel-btn').hidden = true;
  showErrors({});
};

export const showMessage = (text) => {
  document.querySelector('#message').textContent = text;
};

const createCell = (text) => {
  const td = document.createElement('td');
  td.textContent = text;
  return td;
};

export const renderList = (orders, onEdit, onDelete) => {
  const tbody = document.querySelector('#order-body');
  tbody.textContent = '';

  const rows = orders.map((order) => {
    const { id, customer, item, origin, qty } = order;
    const row = document.createElement('tr');

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', () => onEdit(id));

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Hapus';
    deleteButton.addEventListener('click', () => onDelete(id));

    const actionCell = document.createElement('td');
    actionCell.append(editButton, deleteButton);

    row.append(createCell(customer), createCell(item), createCell(origin), createCell(qty), actionCell);
    return row;
  });

  rows.forEach((row) => tbody.appendChild(row));
};
