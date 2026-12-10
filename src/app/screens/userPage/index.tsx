import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import Settings from "./Settings";
import "../../../css/userPage.css";

export default function UserPage() {
  // 18-bosqichda haqiqiy login qilgan foydalanuvchi bilan almashadi
  const member = {
    memberNick: "Martin",
    memberType: "USER",
    memberPhone: "010-1234-5678",
    memberAddress: "Gangnam-gu, Seoul",
    memberDesc: "Weekend footballer. Always hunting for new boots.",
    memberImage: "/icons/default-user.svg",
    memberPoints: 42,
  };

  return (
    <div className="user-page">
      <Container>
        <Box className="page-title">
          My <span>page</span>
        </Box>

        <Stack className="user-container" direction="row">
          <Stack className="user-left">
            <Box className="box-title">Settings</Box>
            <Settings
              memberNick={member.memberNick}
              memberPhone={member.memberPhone}
              memberAddress={member.memberAddress}
              memberDesc={member.memberDesc}
              memberImage={member.memberImage}
            />
          </Stack>

          <Stack className="user-right">
            <Box className="profile-card">
              <img src={member.memberImage} alt={member.memberNick} />
              <Box className="profile-nick">{member.memberNick}</Box>
              <Box className="profile-type">{member.memberType}</Box>
              <Box className="profile-desc">
                {member.memberDesc ? member.memberDesc : "No description"}
              </Box>
              <Stack className="profile-stats" direction="row">
                <Box>
                  <b>{member.memberPoints}</b>
                  <span>Points</span>
                </Box>
                <Box>
                  <b>4</b>
                  <span>Orders</span>
                </Box>
              </Stack>
              <Stack className="profile-sns" direction="row">
                <FacebookIcon />
                <InstagramIcon />
                <TelegramIcon />
              </Stack>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
