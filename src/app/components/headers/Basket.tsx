import { MouseEvent, useState } from "react";
import { Badge, Box, Button, IconButton, Menu, Stack } from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import { useHistory } from "react-router-dom";
import OrderService from "../../services/OrderService";
import { CartItem } from "../../../lib/types/search";
import "../../../css/basket.css";

const DELIVERY_FEE = 3000;
const FREE_DELIVERY_FROM = 50000;

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const history = useHistory();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  // backend'dagi qoida bilan bir xil: 50 000 dan kam bo'lsa yetkazish 3 000
  const itemsPrice = cartItems.reduce(
    (sum: number, item: CartItem) => sum + item.quantity * item.price,
    0
  );
  const deliveryFee = itemsPrice >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const totalPrice = itemsPrice + deliveryFee;
  const itemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  /** HANDLERS **/
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const proceedOrderHandler = async () => {
    try {
      handleClose();
      if (!authMember) throw new Error(Messages.error2);

      const order = new OrderService();
      await order.createOrder(cartItems);

      onDeleteAll(); // buyurtma bazaga yozildi, savatni tozalaymiz

      // REFRESH VIA CONTEXT: Orders sahifasi ro'yxatni qayta yuklaydi
      setOrderBuilder(new Date());
      history.push("/orders");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <Box>
      <IconButton
        aria-label="cart"
        className="cart-button"
        aria-controls={open ? "basket-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <Badge badgeContent={itemsCount} color="primary" showZero>
          <ShoppingCartOutlinedIcon sx={{ color: "#ffffff" }} />
        </Badge>
      </IconButton>

      <Menu
        id="basket-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{ elevation: 0, className: "basket-paper" }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className="basket-frame">
          <Stack className="basket-head" direction="row">
            <span className="basket-title">
              {cartItems.length === 0 ? "Cart is empty" : `Your cart (${itemsCount})`}
            </span>
            {cartItems.length !== 0 ? (
              <button className="clear-all" onClick={onDeleteAll}>
                <DeleteOutlineIcon fontSize="small" /> Clear
              </button>
            ) : null}
          </Stack>

          <Box className="basket-items">
            {cartItems.map((item: CartItem) => (
              <Stack className="basket-item" direction="row" key={item._id}>
                <img src={`${serverApi}/${item.image}`} alt={item.name} />
                <Stack className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-price">
                    ₩{item.price.toLocaleString()} × {item.quantity}
                  </span>
                  <Stack className="item-qty" direction="row">
                    <button onClick={() => onRemove(item)} aria-label="Decrease">
                      <RemoveIcon fontSize="small" />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => onAdd({ ...item, quantity: 1 })}
                      aria-label="Increase"
                    >
                      <AddIcon fontSize="small" />
                    </button>
                  </Stack>
                </Stack>
                <button
                  className="item-delete"
                  onClick={() => onDelete(item)}
                  aria-label="Remove"
                >
                  <CloseIcon fontSize="small" />
                </button>
              </Stack>
            ))}
          </Box>

          {cartItems.length !== 0 ? (
            <Box className="basket-footer">
              <Stack className="sum-row" direction="row">
                <span>Products</span>
                <span>₩{itemsPrice.toLocaleString()}</span>
              </Stack>
              <Stack className="sum-row" direction="row">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "FREE" : `₩${deliveryFee.toLocaleString()}`}</span>
              </Stack>
              {deliveryFee !== 0 ? (
                <Box className="free-hint">
                  Add ₩{(FREE_DELIVERY_FROM - itemsPrice).toLocaleString()} more for free delivery
                </Box>
              ) : null}
              <Stack className="sum-row total" direction="row">
                <span>Total</span>
                <span>₩{totalPrice.toLocaleString()}</span>
              </Stack>
              <Button
                variant="contained"
                className="order-button"
                onClick={proceedOrderHandler}
              >
                Order <span className="btn-arrow">→</span>
              </Button>
            </Box>
          ) : null}
        </Stack>
      </Menu>
    </Box>
  );
}
