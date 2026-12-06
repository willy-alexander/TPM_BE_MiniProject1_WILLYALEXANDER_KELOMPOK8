export const validateOrder = (values) => {
  const { customer, item, origin, qty } = values;
  const errors = {};

  if (customer === '') errors.customer = 'Nama harus diisi';
  if (item === '') errors.item = 'Barang harus diisi';
  if (origin === '') errors.origin = 'Pilih lokasi dulu';
  if (qty === '' || Number(qty) < 1) errors.qty = 'Jumlah minimal 1';

  return errors;
};
