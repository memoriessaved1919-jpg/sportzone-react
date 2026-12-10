import { SyntheticEvent, useState } from "react";
import { Box, Container, Stack, Tab, Tabs } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import { mockOrders } from "./mockOrders";
import { OrderStatus } from "../../../lib/enums/order.enum";
import "../../../css/orders.css";

export default function OrdersPage() {
  const [value, setValue] = useState<string>("1");

  // 18-bosqichda haqiqiy login qilgan foydalanuvchi bilan almashadi
  const member = {
    memberNick: "Martin",
    memberType: "USER",
    memberAddress: "Gangnam-gu, Seoul",
    memberPoints: 42,
    memberImage: "/icons/default-user.svg",
  };

  const pausedOrders = mockOrders.filter(
    (o) => o.orderStatus === OrderStatus.PAUSE,
  );
  const processOrders = mockOrders.filter(
    (o) => o.orderStatus === OrderStatus.PROCESS,
  );
  const finishedOrders = mockOrders.filter(
    (o) => o.orderStatus === OrderStatus.FINISH,
  );

  /** HANDLERS **/
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div className="order-page">
      <Container>
        <Box className="page-title">
          My <span>orders</span>
        </Box>

        <Stack className="order-container" direction="row">
          <Stack className="order-left">
            <Tabs value={value} onChange={handleChange} className="order-tabs">
              <Tab label={`Paused (${pausedOrders.length})`} value="1" />
              <Tab label={`Process (${processOrders.length})`} value="2" />
              <Tab label={`Finished (${finishedOrders.length})`} value="3" />
            </Tabs>

            {value === "1" && <PausedOrders orders={pausedOrders} />}
            {value === "2" && <ProcessOrders orders={processOrders} />}
            {value === "3" && <FinishedOrders orders={finishedOrders} />}
          </Stack>

          <Stack className="order-right">
            <Box className="member-box">
              <img
                className="member-img"
                src={member.memberImage}
                alt={member.memberNick}
              />
              <Box className="member-nick">{member.memberNick}</Box>
              <Box className="member-type">{member.memberType}</Box>
              <Box className="member-points">{member.memberPoints} points</Box>
              <Stack className="member-address" direction="row">
                <LocationOnOutlinedIcon />
                {member.memberAddress ? member.memberAddress : "No address"}
              </Stack>
            </Box>

            <Box className="pay-card">
              <Box className="card-brand">
                SPORT<b>ZONE</b> PAY
              </Box>
              <Box className="card-number">**** **** **** 4417</Box>
              <Stack className="card-bottom" direction="row">
                <span>{member.memberNick.toUpperCase()}</span>
                <span>07/29</span>
              </Stack>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
