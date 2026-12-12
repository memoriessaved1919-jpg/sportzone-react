import { SyntheticEvent, useEffect, useState } from "react";
import { Box, Container, Stack, Tab, Tabs } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { useHistory } from "react-router-dom";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import { setFinishedOrders, setPausedOrders, setProcessOrders } from "./slice";
import { Order, OrderInquiry } from "../../../lib/types/order";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { serverApi } from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import "../../../css/orders.css";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPausedOrders: (data: Order[]) => dispatch(setPausedOrders(data)),
  setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
  setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});

export default function OrdersPage() {
  const { setPausedOrders, setProcessOrders, setFinishedOrders } =
    actionDispatch(useDispatch());
  const { authMember, orderBuilder } = useGlobals();
  const history = useHistory();
  const [value, setValue] = useState<string>("1");

  useEffect(() => {
    if (!authMember) return;
    const order = new OrderService();
    const inquiry = (orderStatus: OrderStatus): OrderInquiry => ({
      page: 1,
      limit: 20,
      orderStatus,
    });

    order
      .getMyOrders(inquiry(OrderStatus.PAUSE))
      .then((data) => setPausedOrders(data))
      .catch((err) => console.log(err));

    order
      .getMyOrders(inquiry(OrderStatus.PROCESS))
      .then((data) => setProcessOrders(data))
      .catch((err) => console.log(err));

    order
      .getMyOrders(inquiry(OrderStatus.FINISH))
      .then((data) => setFinishedOrders(data))
      .catch((err) => console.log(err));
    // orderBuilder o'zgarsa (buyurtma berildi / holati o'zgardi) qayta yuklanadi
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderBuilder, authMember]);

  // login qilinmagan bo'lsa bu sahifaga kirib bo'lmaydi
  useEffect(() => {
    if (!authMember) history.push("/");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authMember]);

  if (!authMember) return null;

  /** HANDLERS **/
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const memberImage = authMember.memberImage
    ? `${serverApi}/${authMember.memberImage}`
    : "/icons/default-user.svg";

  return (
    <div className="order-page">
      <Container>
        <Box className="page-title">
          My <span>orders</span>
        </Box>

        <Stack className="order-container" direction="row">
          <Stack className="order-left">
            <Tabs value={value} onChange={handleChange} className="order-tabs">
              <Tab label="Paused" value="1" />
              <Tab label="Process" value="2" />
              <Tab label="Finished" value="3" />
            </Tabs>

            {value === "1" && <PausedOrders setValue={setValue} />}
            {value === "2" && <ProcessOrders setValue={setValue} />}
            {value === "3" && <FinishedOrders />}
          </Stack>

          <Stack className="order-right">
            <Box className="member-box">
              <img className="member-img" src={memberImage} alt={authMember.memberNick} />
              <Box className="member-nick">{authMember.memberNick}</Box>
              <Box className="member-type">{authMember.memberType}</Box>
              <Box className="member-points">{authMember.memberPoints} points</Box>
              <Stack className="member-address" direction="row">
                <LocationOnOutlinedIcon />
                {authMember.memberAddress ? authMember.memberAddress : "No address"}
              </Stack>
            </Box>

            <Box className="pay-card">
              <Box className="card-brand">
                SPORT<b>ZONE</b> PAY
              </Box>
              <Box className="card-number">**** **** **** 4417</Box>
              <Stack className="card-bottom" direction="row">
                <span>{authMember.memberNick.toUpperCase()}</span>
                <span>07/29</span>
              </Stack>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
