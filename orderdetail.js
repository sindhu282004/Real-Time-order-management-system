import React, { useEffect, useState } from 'react';
import { getOrder } from '../api';
import { useParams } from 'react-router-dom';

function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  useEffect(() => {
    getOrder(id).then(res => setOrder(res.data));
  }, [id]);
  if (!order) return <div>Loading...</div>;
  return (
    <div>
      <h3>Order Detail</h3>
      <p><b>Customer:</b> {order.customerName}</p>
      <p><b>Order Amount:</b> {order.orderAmount}</p>
      <p><b>Order Date:</b> {order.orderDate}</p>
      <a href={order.invoiceFileUrl} download>Download Invoice</a>
    </div>
  );
}
export default OrderDetail;
