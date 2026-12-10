import { Box, Button } from "@mui/material";
import OrderCard from "./OrderCard";
import { MockOrder } from "./mockOrders";

export default function PausedOrders({ orders }: { orders: MockOrder[] }) {
  return (
    <Box className="order-list">
      {orders.length !== 0 ? (
        orders.map((order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              <>
                {/* 19-bosqichda: PAUSE → DELETE */}
                <Button variant="outlined" className="cancel-button">
                  Cancel
                </Button>
                {/* 19-bosqichda: PAUSE → PROCESS */}
                <Button variant="contained" className="pay-button">
                  Payment
                </Button>
              </>
            }
          />
        ))
      ) : (
        <Box className="no-data">No paused orders</Box>
      )}
    </Box>
  );
}
