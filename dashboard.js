import React, { useEffect, useState } from 'react';
import { fetchOrders } from '../api';

function Dashboard() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    fetchOrders().then(res => setOrders(res.data));
  }, []);
  return (
    <table>
      <thead>
        <tr>
          <th>Order ID</th><th>Customer</th><th>Amount</th>
          <th>Date</th><th>Invoice</th>
        </tr>
      </thead>
      <tbody>
        {orders.map(order => (
          <tr key={order.orderId}>
            <td>{order.orderId}</td>
            <td>{order.customerName}</td>
            <td>{order.orderAmount}</td>
            <td>{order.orderDate}</td>
            <td><a href={order.invoiceFileUrl}>Download</a></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default Dashboard;
