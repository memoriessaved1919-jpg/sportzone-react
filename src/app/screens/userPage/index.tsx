import { useEffect } from "react";
import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import { useHistory } from "react-router-dom";
import Settings from "./Settings";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import "../../../css/userPage.css";

export default function UserPage() {
  const { authMember } = useGlobals();
  const history = useHistory();

  // login qilinmagan bo'lsa bu sahifaga kirib bo'lmaydi
  useEffect(() => {
    if (!authMember) history.push("/");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authMember]);

  if (!authMember) return null;

  const memberImage = authMember.memberImage
    ? `${serverApi}/${authMember.memberImage}`
    : "/icons/default-user.svg";
  const memberSince = new Date(authMember.createdAt).getFullYear();

  return (
    <div className="user-page">
      <Container>
        <Box className="page-title">
          My <span>page</span>
        </Box>

        <Stack className="user-container" direction="row">
          <Stack className="user-left">
            <Box className="box-title">Settings</Box>
            <Settings />
          </Stack>

          <Stack className="user-right">
            <Box className="profile-card">
              <img src={memberImage} alt={authMember.memberNick} />
              <Box className="profile-nick">{authMember.memberNick}</Box>
              <Box className="profile-type">{authMember.memberType}</Box>
              <Box className="profile-desc">
                {authMember.memberDesc ? authMember.memberDesc : "No description"}
              </Box>
              <Stack className="profile-stats" direction="row">
                <Box>
                  <b>{authMember.memberPoints}</b>
                  <span>Points</span>
                </Box>
                <Box>
                  <b>{memberSince}</b>
                  <span>Member since</span>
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
