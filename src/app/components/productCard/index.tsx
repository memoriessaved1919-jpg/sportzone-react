import { Box, Chip, Stack } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { getSalePrice } from "../../../lib/config";
import "../../../css/productCard.css";

interface ProductCardProps {
  name: string;
  price: number;
  discount?: number; // foizda
  image: string;
  collection: string;
  size?: string;
  views?: number;
  badge?: string;
  onClick?: () => void;
  onAddToCart?: () => void;
}

export default function ProductCard(props: ProductCardProps) {
  const {
    name,
    price,
    discount,
    image,
    collection,
    size,
    views,
    badge,
    onClick,
    onAddToCart,
  } = props;
  const onSale = !!discount && discount > 0;

  return (
    <Box className="sz-card product-card" onClick={onClick}>
      <Box className="product-img-box">
        {onSale ? (
          <span className="product-badge sale">-{discount}%</span>
        ) : badge ? (
          <span className="product-badge">{badge}</span>
        ) : null}
        <img className="sz-card-img" src={image} alt={name} />
        <button
          className="add-cart-btn"
          aria-label="Add to cart"
          onClick={(e) => {
            e.stopPropagation(); // kartochka bosilishi (sahifaga o'tish) ishlamasin
            if (onAddToCart) onAddToCart();
          }}
        >
          <AddShoppingCartIcon fontSize="small" />
        </button>
      </Box>

      <Stack className="product-info">
        <Stack className="product-meta">
          <span className="product-collection">{collection}</span>
          {views !== undefined ? (
            <span className="product-views">
              <VisibilityOutlinedIcon sx={{ fontSize: 16 }} /> {views}
            </span>
          ) : null}
        </Stack>
        <Box className="product-name">{name}</Box>
        <Stack className="product-bottom">
          <Box className="product-price">
            ₩{getSalePrice(price, discount).toLocaleString()}
            {onSale ? <s className="old-price">₩{price.toLocaleString()}</s> : null}
          </Box>
          {size ? <Chip className="product-size" label={size} size="small" /> : null}
        </Stack>
      </Stack>
    </Box>
  );
}
