import { Box, Button } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import OrderCard from "./OrderCard";
import { retrieveProcessOrders } from "./selector";
import { Order, OrderUpdateInput } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";

/** REDUX SLICE & SELECTOR **/
const processOrdersRetriever = createSelector(
  retrieveProcessOrders,
  (processOrders) => ({ processOrders })
);

interface ProcessOrdersProps {
  setValue: (input: string) => void;
}

export default function ProcessOrders(props: ProcessOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { processOrders } = useSelector(processOrdersRetriever);

  /** HANDLERS **/
  const finishOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const input: OrderUpdateInput = { orderId, orderStatus: OrderStatus.FINISH };
      const confirmation = window.confirm("Have you received your order?");
      if (!confirmation) return;

      const order = new OrderService();
      await order.updateOrder(input);

      setValue("3"); // Finished tabiga o'tish
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box className="order-list">
      {processOrders.length !== 0 ? (
        processOrders.map((order: Order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              <Button
                variant="contained"
                className="pay-button"
                onClick={() => finishOrderHandler(order._id)}
              >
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
