import { Box, Container, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { NavLink } from "react-router-dom";
import ProductCard from "../../components/productCard";

// 16-bosqichda backenddan (order=createdAt) keladigan ma'lumot bilan almashadi
const newProducts = [
  { productName: "Court Pro Basketball Shoes", productPrice: 159000, productCollection: "BASKETBALL", productSize: "280", productImages: ["/img/products/basketball-shoes-mint-side.jpg"] },
  { productName: "Nike Mercurial Vapor Blue", productPrice: 175000, productCollection: "FOOTBALL", productSize: "275", productImages: ["/img/products/football-boots-blue.jpg"] },
  { productName: "Tiro 24 Training T-Shirt", productPrice: 39000, productCollection: "FITNESS", productSize: "M", productImages: ["/img/products/training-tshirt-blue.jpg"] },
  { productName: "Pro Match Football", productPrice: 59000, productCollection: "FOOTBALL", productSize: "FREE", productImages: ["/img/products/football-ball-puma-pl.jpg"] },
];

export default function NewProducts() {
  return (
    <div className="new-products-frame">
      <Container>
        <Stack className="section-head" direction="row">
          <Box className="section-title">
            Fresh <span>drops</span>
          </Box>
          <NavLink to="/products" className="section-link">
            View all <ArrowOutwardIcon sx={{ fontSize: 18 }} />
          </NavLink>
        </Stack>

        {newProducts.length !== 0 ? (
          <Box className="product-grid">
            {newProducts.map((product) => (
              <ProductCard
                key={product.productName}
                name={product.productName}
                price={product.productPrice}
                image={product.productImages[0]}
                collection={product.productCollection}
                size={product.productSize}
                badge="NEW"
              />
            ))}
          </Box>
        ) : (
          <Box className="no-data">New products are not available!</Box>
        )}
      </Container>
    </div>
  );
}
