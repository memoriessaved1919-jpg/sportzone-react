import { Box, Button } from "@mui/material";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import OrderCard from "./OrderCard";
import { retrievePausedOrders } from "./selector";
import { Order, OrderUpdateInput } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { Messages } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import MemberService from "../../services/MemberService";

/** REDUX SLICE & SELECTOR **/
const pausedOrdersRetriever = createSelector(
  retrievePausedOrders,
  (pausedOrders) => ({ pausedOrders })
);

interface PausedOrdersProps {
  setValue: (input: string) => void;
}

export default function PausedOrders(props: PausedOrdersProps) {
  const { setValue } = props;
  const { authMember, setAuthMember, setOrderBuilder } = useGlobals();
  const { pausedOrders } = useSelector(pausedOrdersRetriever);

  /** HANDLERS **/
  const deleteOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const input: OrderUpdateInput = { orderId, orderStatus: OrderStatus.DELETE };
      const confirmation = window.confirm("Do you want to delete this order?");
      if (!confirmation) return;

      const order = new OrderService();
      await order.updateOrder(input);
      setOrderBuilder(new Date()); // ro'yxatlarni qayta yuklash
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const processOrderHandler = async (orderId: string) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      // haqiqiy to'lov tizimi (PAYMENT) shu yerga ulanadi

      const input: OrderUpdateInput = { orderId, orderStatus: OrderStatus.PROCESS };
      const confirmation = window.confirm("Do you want to proceed with payment?");
      if (!confirmation) return;

      const order = new OrderService();
      await order.updateOrder(input);

      // to'lovdan keyin backend +1 ball beradi: yangi ma'lumotni olamiz
      const member = new MemberService();
      const updated = await member.getMemberDetail();
      setAuthMember(updated);

      setValue("2"); // Process tabiga o'tish
      setOrderBuilder(new Date());
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box className="order-list">
      {pausedOrders.length !== 0 ? (
        pausedOrders.map((order: Order) => (
          <OrderCard
            key={order._id}
            order={order}
            actions={
              <>
                <Button
                  variant="outlined"
                  className="cancel-button"
                  onClick={() => deleteOrderHandler(order._id)}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  className="pay-button"
                  onClick={() => processOrderHandler(order._id)}
                >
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
