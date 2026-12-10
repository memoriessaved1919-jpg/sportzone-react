import { Box, Container, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { NavLink } from "react-router-dom";
import ProductCard from "../../components/productCard";

// 16-bosqichda backenddan (order=productViews) keladigan ma'lumot bilan almashadi
const popularProducts = [
  { productName: "Nike Mercurial Vapor 16 Elite", productPrice: 189000, productCollection: "FOOTBALL", productViews: 248, productImages: ["/img/products/football-boots-red-side.jpg"] },
  { productName: "Pro Staff Tennis Racket", productPrice: 249000, productCollection: "TENNIS", productViews: 197, productImages: ["/img/products/tennis-racket-hand.jpg"] },
  { productName: "Indoor Game Basketball", productPrice: 69000, productCollection: "BASKETBALL", productViews: 163, productImages: ["/img/products/basketball-ball-classic.jpg"] },
  { productName: "Adjustable Dumbbell 20kg", productPrice: 129000, productCollection: "FITNESS", productViews: 142, productImages: ["/img/products/dumbbell-chrome.jpg"] },
];

export default function PopularProducts() {
  return (
    <div className="popular-frame">
      <Container>
        <Stack className="section-head" direction="row">
          <Box className="section-title">
            Popular <span>gear</span>
          </Box>
          <NavLink to="/products" className="section-link">
            View all <ArrowOutwardIcon sx={{ fontSize: 18 }} />
          </NavLink>
        </Stack>

        {popularProducts.length !== 0 ? (
          <Box className="product-grid">
            {popularProducts.map((product) => (
              <ProductCard
                key={product.productName}
                name={product.productName}
                price={product.productPrice}
                image={product.productImages[0]}
                collection={product.productCollection}
                views={product.productViews}
                badge="HOT"
              />
            ))}
          </Box>
        ) : (
          <Box className="no-data">Popular products are not available!</Box>
        )}
      </Container>
    </div>
  );
}
