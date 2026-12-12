import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TelegramIcon from "@mui/icons-material/Telegram";
import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <div className="footer">
      <Container>
        <Stack className="footer-top">
          <Box className="brand">
            <Box className="brand-logo">
              <img src="/icons/sportzone-mark.svg" alt="" />
              <span>
                SPORT<b>ZONE</b>
              </span>
            </Box>
            <Box className="foot-desc-txt">
              SportZone brings football, basketball, fitness and tennis gear
              together in one place. Quality equipment for every player, from
              first training to the final match.
            </Box>
            <Box className="sns-context">
              <FacebookIcon />
              <InstagramIcon />
              <YouTubeIcon />
              <TelegramIcon />
            </Box>
          </Box>

          <Stack flexDirection="row" gap="100px">
            <Box>
              <Box className="foot-category-title">Pages</Box>
              <Box className="foot-category-link">
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                {authMember && <Link to="/orders">Orders</Link>}
                <Link to="/help">Help</Link>
              </Box>
            </Box>

            <Box>
              <Box className="foot-category-title">Find us</Box>
              <Box className="foot-category-link">
                <Box className="find-us">
                  <span>L.</span>
                  <div>Gangnam-gu, Seoul</div>
                </Box>
                <Box className="find-us">
                  <span>P.</span>
                  <div>+82 10 0000 0000</div>
                </Box>
                <Box className="find-us">
                  <span>E.</span>
                  <div>hello@sportzone.kr</div>
                </Box>
                <Box className="find-us">
                  <span>H.</span>
                  <div>Every day 10:00 - 21:00</div>
                </Box>
              </Box>
            </Box>
          </Stack>
        </Stack>

        <Box className="divider" />
        <Box className="copyright-txt">
          © {new Date().getFullYear()} SportZone. All rights reserved.
        </Box>
      </Container>
    </div>
  );
}
