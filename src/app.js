import { seedOrders, setOrders, getOrders, findOrder, addOrder, updateOrder, deleteOrder } from './data/state.js';
import { validateOrder } from './utils/helpers.js';
import { simulateRequest } from './utils/asyncSim.js';
import { readForm, showErrors, fillForm, resetForm, showMessage, renderList } from './ui/render.js';

let editId = null; // null berarti sedang tambah data

const shouldFail = () => document.querySelector('#simulate-error').checked;

const refresh = () => {
  renderList(getOrders(), handleEdit, handleDelete);
};

const handleEdit = (id) => {
  editId = id;
  fillForm(findOrder(id));
};

const handleDelete = async (id) => {
  try {
    showMessage('Menghapus...');
    await simulateRequest(() => deleteOrder(id), shouldFail());
    showMessage('Data berhasil dihapus');
    if (editId === id) {
      editId = null;
      resetForm();
    }
    refresh();
  } catch (error) {
    showMessage(`Gagal: ${error.message}`);
  }
};

const handleSubmit = async (event) => {
  event.preventDefault();

  const values = readForm();
  const errors = validateOrder(values);
  showErrors(errors);
  if (Object.keys(errors).length > 0) return;

  const data = { ...values, qty: Number(values.qty) };

  try {
    showMessage('Menyimpan...');
    if (editId === null) {
      await simulateRequest(() => addOrder(data), shouldFail());
    } else {
      await simulateRequest(() => updateOrder(editId, data), shouldFail());
    }
    showMessage('Data berhasil disimpan');
    editId = null;
    resetForm();
    refresh();
  } catch (error) {
    showMessage(`Gagal: ${error.message}`);
  }
};

const handleCancel = () => {
  editId = null;
  resetForm();
};

const loadData = async () => {
  try {
    showMessage('Memuat data...');
    const data = await simulateRequest(() => seedOrders);
    setOrders(data);
    showMessage('');
    refresh();
  } catch (error) {
    showMessage(`Gagal: ${error.message}`);
  }
};

document.querySelector('#order-form').addEventListener('submit', handleSubmit);
document.querySelector('#cancel-btn').addEventListener('click', handleCancel);
loadData();
