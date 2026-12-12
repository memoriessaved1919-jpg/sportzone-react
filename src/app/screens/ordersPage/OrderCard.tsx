import { ReactNode } from "react";
import { Box, Stack } from "@mui/material";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";

interface OrderCardProps {
  order: Order;
  actions?: ReactNode; // har bir tab o'z tugmalarini beradi
}

export default function OrderCard({ order, actions }: OrderCardProps) {
  // narxlar backend hisoblagan qiymatlardan olinadi
  const itemsTotal = order.orderTotal - order.orderDelivery;
  const orderDate = new Date(order.createdAt).toLocaleDateString("en-CA");

  return (
    <Box className="order-card">
      <Stack className="order-head" direction="row">
        <span className="order-id">#{order._id.slice(-6).toUpperCase()}</span>
        <span className="order-date">{orderDate}</span>
      </Stack>

      <Stack className="order-items">
        {order.orderItems.map((item: OrderItem) => {
          const product = order.productData.find(
            (ele: Product) => ele._id === item.productId
          );
          const imagePath = product?.productImages[0]
            ? `${serverApi}/${product.productImages[0]}`
            : "/icons/default-user.svg";
          return (
            <Stack className="order-item" direction="row" key={item._id}>
              <img src={imagePath} alt={product?.productName} />
              <Box className="item-name">
                {product ? product.productName : "Deleted product"}
              </Box>
              <Box className="item-calc">
                ₩{item.itemPrice.toLocaleString()} × {item.itemQuantity}
              </Box>
              <Box className="item-sum">
                ₩{(item.itemPrice * item.itemQuantity).toLocaleString()}
              </Box>
            </Stack>
          );
        })}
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
          <b>₩{order.orderTotal.toLocaleString()}</b>
        </Stack>
        <Stack className="order-actions" direction="row">
          {actions}
        </Stack>
      </Stack>
    </Box>
  );
}
