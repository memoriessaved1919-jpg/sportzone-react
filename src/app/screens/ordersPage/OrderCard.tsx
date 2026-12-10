import { ReactNode } from "react";
import { Box, Stack } from "@mui/material";
import { MockOrder } from "./mockOrders";

interface OrderCardProps {
  order: MockOrder;
  actions?: ReactNode; // har bir tab o'z tugmalarini beradi
}

export default function OrderCard({ order, actions }: OrderCardProps) {
  const itemsTotal = order.orderItems.reduce(
    (sum, item) => sum + item.itemPrice * item.itemQuantity,
    0,
  );
  const total = itemsTotal + order.orderDelivery;

  return (
    <Box className="order-card">
      <Stack className="order-head" direction="row">
        <span className="order-id">#{order._id}</span>
        <span className="order-date">{order.createdAt}</span>
      </Stack>

      <Stack className="order-items">
        {order.orderItems.map((item) => (
          <Stack className="order-item" direction="row" key={item.productName}>
            <img src={item.productImage} alt={item.productName} />
            <Box className="item-name">{item.productName}</Box>
            <Box className="item-calc">
              ₩{item.itemPrice.toLocaleString()} × {item.itemQuantity}
            </Box>
            <Box className="item-sum">
              ₩{(item.itemPrice * item.itemQuantity).toLocaleString()}
            </Box>
          </Stack>
        ))}
      </Stack>

      <Stack className="order-total" direction="row">
        <Stack className="total-lines" direction="row">
          <span>Products ₩{itemsTotal.toLocaleString()}</span>
          <span>+</span>
          <span>
            Delivery{" "}
            {order.orderDelivery === 0
              ? "FREE"
              : `₩${order.orderDelivery.toLocaleString()}`}
          </span>
          <span>=</span>
          <b>₩{total.toLocaleString()}</b>
        </Stack>
        <Stack className="order-actions" direction="row">
          {actions}
        </Stack>
      </Stack>
    </Box>
  );
}
