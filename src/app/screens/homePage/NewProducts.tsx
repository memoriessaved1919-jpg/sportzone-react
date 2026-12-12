import { Box, Container, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { NavLink, useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import ProductCard from "../../components/productCard";
import { retrieveNewProducts } from "./selector";
import { getSalePrice, serverApi } from "../../../lib/config";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";

/** REDUX SLICE & SELECTOR **/
const newProductsRetriever = createSelector(
  retrieveNewProducts,
  (newProducts) => ({ newProducts })
);

interface NewProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function NewProducts(props: NewProductsProps) {
  const { onAdd } = props;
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
                discount={product.productDiscount}
                image={`${serverApi}/${product.productImages[0]}`}
                collection={product.productCollection}
                size={product.productSize}
                badge="NEW"
                onClick={() => history.push(`/products/${product._id}`)}
                onAddToCart={() =>
                  onAdd({
                    _id: product._id,
                    quantity: 1,
                    name: product.productName,
                    price: getSalePrice(
                      product.productPrice,
                      product.productDiscount
                    ),
                    image: product.productImages[0],
                  })
                }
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
