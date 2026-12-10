import { useEffect, useState } from "react";
import { Box, Button, Chip, Container, Stack } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { NavLink, useParams } from "react-router-dom";
import { mockProducts } from "./mockProducts";

const FREE_DELIVERY_FROM = 50000;

export default function ChosenProduct() {
  const { productId } = useParams<{ productId: string }>();
  const product = mockProducts.find((item) => item._id === productId);

  const [activeImage, setActiveImage] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);

  // boshqa mahsulotga o'tilganda rasm va sonni boshlang'ich holatga qaytaramiz
  useEffect(() => {
    setActiveImage(0);
    setQuantity(1);
  }, [productId]);

  if (!product) {
    return (
      <Container className="chosen-product">
        <Box className="no-data">Product not found!</Box>
        <NavLink to="/products" className="back-link">
          <ArrowBackIcon /> Back to products
        </NavLink>
      </Container>
    );
  }

  /** HANDLERS **/
  const decreaseHandler = () => setQuantity((prev) => Math.max(1, prev - 1));
  const increaseHandler = () =>
    setQuantity((prev) => Math.min(product.productLeftCount, prev + 1));

  return (
    <div className="chosen-product">
      <Container>
        <NavLink to="/products" className="back-link">
          <ArrowBackIcon /> Back to products
        </NavLink>

        <Stack className="chosen-wrap" direction="row">
          <Stack className="gallery">
            <Box className="main-image">
              <img src={product.productImages[activeImage]} alt={product.productName} />
            </Box>
            {product.productImages.length > 1 ? (
              <Stack className="thumbs" direction="row">
                {product.productImages.map((image, index) => (
                  <button
                    key={image}
                    className={`thumb ${activeImage === index ? "active" : ""}`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Image ${index + 1}`}
                  >
                    <img src={image} alt="" />
                  </button>
                ))}
              </Stack>
            ) : null}
          </Stack>

          <Stack className="info">
            <Stack className="info-top" direction="row">
              <span className="info-collection">
                {product.productCollection} · {product.productType}
              </span>
              <span className="info-views">
                <VisibilityOutlinedIcon sx={{ fontSize: 18 }} /> {product.productViews}
              </span>
            </Stack>

            <Box className="info-brand">{product.productBrand}</Box>
            <Box className="info-name">{product.productName}</Box>
            <Box className="info-price">₩{product.productPrice.toLocaleString()}</Box>

            <Box className="info-desc">
              {product.productDesc ? product.productDesc : "No description"}
            </Box>

            <Stack className="info-row" direction="row">
              <span className="info-label">Size</span>
              <Chip className="info-size" label={product.productSize} />
            </Stack>

            <Stack className="info-row" direction="row">
              <span className="info-label">Stock</span>
              <span className={product.productLeftCount > 0 ? "in-stock" : "out-stock"}>
                {product.productLeftCount > 0
                  ? `${product.productLeftCount} left`
                  : "Sold out"}
              </span>
            </Stack>

            <Stack className="buy-row" direction="row">
              <Stack className="quantity" direction="row">
                <button onClick={decreaseHandler} aria-label="Decrease">
                  <RemoveIcon />
                </button>
                <span>{quantity}</span>
                <button onClick={increaseHandler} aria-label="Increase">
                  <AddIcon />
                </button>
              </Stack>

              {/* 17-bosqichda savatga qo'shish logikasi ulanadi */}
              <Button
                variant="contained"
                className="add-basket-button"
                disabled={product.productLeftCount === 0}
              >
                Add to basket <span className="btn-arrow">→</span>
              </Button>
            </Stack>

            <Stack className="delivery-note" direction="row">
              <LocalShippingOutlinedIcon />
              Free delivery from ₩{FREE_DELIVERY_FROM.toLocaleString()}
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
