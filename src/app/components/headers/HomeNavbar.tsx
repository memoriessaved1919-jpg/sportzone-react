import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import { CartItem } from "../../../lib/types/search";

const tickerItems = [
  "Football",
  "Basketball",
  "Fitness",
  "Tennis",
  "Free delivery from 50 000₩",
  "New season 2026",
];

interface HomeNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function HomeNavbar(props: HomeNavbarProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const authMember = null; // 18-bosqichda haqiqiy login holati bilan almashadi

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

            <Basket
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove}
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
            />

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
