import { Box } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import OrderCard from "./OrderCard";
import { MockOrder } from "./mockOrders";

export default function FinishedOrders({ orders }: { orders: MockOrder[] }) {
  return (
    <Box className="order-list">
      {orders.length !== 0 ? (
        orders.map((order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              <span className="finished-label">
                <CheckCircleOutlineIcon /> Delivered
              </span>
            }
          />
        ))
      ) : (
        <Box className="no-data">No finished orders</Box>
      )}
    </Box>
  );
}
