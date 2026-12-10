import { Box, Container, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { NavLink, useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import ProductCard from "../../components/productCard";
import { retrieveNewProducts } from "./selector";
import { serverApi } from "../../../lib/config";
import { Product } from "../../../lib/types/product";

/** REDUX SLICE & SELECTOR **/
const newProductsRetriever = createSelector(
  retrieveNewProducts,
  (newProducts) => ({ newProducts })
);

export default function NewProducts() {
  const history = useHistory();
  const { newProducts } = useSelector(newProductsRetriever);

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
            {newProducts.map((product: Product) => (
              <ProductCard
                key={product._id}
                name={product.productName}
                price={product.productPrice}
                image={`${serverApi}/${product.productImages[0]}`}
                collection={product.productCollection}
                size={product.productSize}
                badge="NEW"
                onClick={() => history.push(`/products/${product._id}`)}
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
