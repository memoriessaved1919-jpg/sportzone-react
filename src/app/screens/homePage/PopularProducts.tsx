import { Box, Container, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { NavLink, useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import ProductCard from "../../components/productCard";
import { retrievePopularProducts } from "./selector";
import { serverApi } from "../../../lib/config";
import { Product } from "../../../lib/types/product";

/** REDUX SLICE & SELECTOR **/
const popularProductsRetriever = createSelector(
  retrievePopularProducts,
  (popularProducts) => ({ popularProducts })
);

export default function PopularProducts() {
  const history = useHistory();
  const { popularProducts } = useSelector(popularProductsRetriever);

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
            {popularProducts.map((product: Product) => (
              <ProductCard
                key={product._id}
                name={product.productName}
                price={product.productPrice}
                image={`${serverApi}/${product.productImages[0]}`}
                collection={product.productCollection}
                views={product.productViews}
                badge="HOT"
                onClick={() => history.push(`/products/${product._id}`)}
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
