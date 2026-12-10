import { Badge, Box, Button, Container, IconButton, Stack } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { NavLink } from "react-router-dom";
import { MouseEvent, useRef } from "react";

const tickerItems = [
  "Football",
  "Basketball",
  "Fitness",
  "Tennis",
  "Free delivery from 50 000₩",
  "New season 2026",
];

export default function HomeNavbar() {
  const authMember = null; // 18-bosqichda haqiqiy login holati bilan almashadi
  const heroRef = useRef<HTMLDivElement>(null);

  /** HANDLERS **/
  const heroTiltHandler = (e: MouseEvent<HTMLDivElement>) => {
    const box = heroRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 ... 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    box.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
    box.style.setProperty("--ry", `${(x * 18).toFixed(2)}deg`);
  };

  const heroResetHandler = () => {
    const box = heroRef.current;
    if (!box) return;
    box.style.setProperty("--rx", "0deg");
    box.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="home-navbar">
      <Container className="navbar-container">
        <Stack className="menu">
          <Box>
            <NavLink to="/">
              <Box className="brand-logo">
                <img src="/icons/sportzone-mark.svg" alt="" />
                <span>
                  SPORT<b>ZONE</b>
                </span>
              </Box>
            </NavLink>
          </Box>

          <Stack className="links">
            <Box className="hover-line">
              <NavLink to="/" exact activeClassName="underline">
                Home
              </NavLink>
            </Box>
            <Box className="hover-line">
              <NavLink to="/products" activeClassName="underline">
                Products
              </NavLink>
            </Box>
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/orders" activeClassName="underline">
                  Orders
                </NavLink>
              </Box>
            ) : null}
            {authMember ? (
              <Box className="hover-line">
                <NavLink to="/member-page" activeClassName="underline">
                  My page
                </NavLink>
              </Box>
            ) : null}
            <Box className="hover-line">
              <NavLink to="/help" activeClassName="underline">
                Help
              </NavLink>
            </Box>

            {/* SAVAT: 17-bosqichda Basket komponenti bilan almashadi */}
            <IconButton aria-label="cart" className="cart-button">
              <Badge badgeContent={0} color="primary" showZero>
                <ShoppingCartOutlinedIcon sx={{ color: "#ffffff" }} />
              </Badge>
            </IconButton>

            {!authMember ? (
              <Box>
                <Button variant="contained" className="login-button">
                  Login
                </Button>
              </Box>
            ) : (
              <img className="user-avatar" src="/icons/default-user.svg" alt="user" />
            )}
          </Stack>
        </Stack>

        <Stack className="header-frame">
          <Stack className="detail">
            <Box className="season-tag">New season 2026</Box>
            <Box className="head-main-txt">
              Gear up.
              <br />
              <span>Play hard.</span>
            </Box>
            <Box className="wel-txt">Sport equipment for every game</Box>
            <Box className="service-txt">Free delivery from 50 000 won</Box>
            <Box className="signup">
              <NavLink to="/products">
                <Button variant="contained" className="signup-button">
                  SHOP NOW <span className="btn-arrow">→</span>
                </Button>
              </NavLink>
              {!authMember ? (
                <Button variant="outlined" className="shop-button">
                  SIGN UP
                </Button>
              ) : null}
            </Box>
          </Stack>
          <Box
            className="logo-frame"
            ref={heroRef}
            onMouseMove={heroTiltHandler}
            onMouseLeave={heroResetHandler}
          >
            <div className="hero-ball"></div>
            <div className="hero-shoe-wrap">
              <img className="hero-shoe" src="/img/hero-shoe.svg" alt="SportZone sneaker" />
            </div>
            <div className="hero-shadow"></div>
          </Box>
        </Stack>
      </Container>

      <div className="ticker">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span key={index}>{item} ✦</span>
          ))}
        </div>
      </div>
    </div>
  );
}
