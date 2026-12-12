import { Box } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import OrderCard from "./OrderCard";
import { retrieveFinishedOrders } from "./selector";
import { Order } from "../../../lib/types/order";

/** REDUX SLICE & SELECTOR **/
const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders })
);

export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);

  return (
    <Box className="order-list">
      {finishedOrders.length !== 0 ? (
        finishedOrders.map((order: Order) => (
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
