import React, { useState } from 'react';
import { createOrder } from '../api';

function CreateOrder() {
  const [customerName, setCustomerName] = useState('');
  const [orderAmount, setOrderAmount] = useState('');
  const [invoiceFile, setInvoiceFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('customerName', customerName);
    data.append('orderAmount', orderAmount);
    data.append('invoiceFile', invoiceFile);
    createOrder(data).then(/* handle success */);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={customerName} onChange={e => setCustomerName(e.target.value)} required placeholder="Customer Name" />
      <input value={orderAmount} type="number" onChange={e => setOrderAmount(e.target.value)} required placeholder="Order Amount" />
      <input type="file" onChange={e => setInvoiceFile(e.target.files[0])} required accept="application/pdf" />
      <button type="submit">Create Order</button>
    </form>
  );
}
export default CreateOrder;
