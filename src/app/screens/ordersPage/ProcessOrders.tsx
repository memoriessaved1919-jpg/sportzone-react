import { Box, Button } from "@mui/material";
import OrderCard from "./OrderCard";
import { MockOrder } from "./mockOrders";

export default function ProcessOrders({ orders }: { orders: MockOrder[] }) {
  return (
    <Box className="order-list">
      {orders.length !== 0 ? (
        orders.map((order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              /* 19-bosqichda: PROCESS → FINISH */
              <Button variant="contained" className="pay-button">
                Confirm delivery
              </Button>
            }
          />
        ))
      ) : (
        <Box className="no-data">No orders in process</Box>
      )}
    </Box>
  );
}
