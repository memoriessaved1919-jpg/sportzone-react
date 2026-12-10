import { Badge, Box, Button, Container, IconButton, Stack } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { NavLink } from "react-router-dom";

export default function OtherNavbar() {
  const authMember = null; // 18-bosqichda haqiqiy login holati bilan almashadi

  return (
    <div className="other-navbar">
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
              <NavLink to="/">Home</NavLink>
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
      </Container>
    </div>
  );
}
