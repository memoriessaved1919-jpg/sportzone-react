import { useEffect, useState } from "react";
import { Box, Button, Chip, Container, Stack } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { NavLink, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import { Product } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { getSalePrice, Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import ProductService from "../../services/ProductService";
import { setChosenProduct } from "./slice";
import { retrieveChosenProduct } from "./selector";

const FREE_DELIVERY_FROM = 50000;

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setChosenProduct: (data: Product | null) => dispatch(setChosenProduct(data)),
});

const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  (chosenProduct) => ({ chosenProduct })
);

interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}

export default function ChosenProduct(props: ChosenProductProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setChosenProduct } = actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { authMember } = useGlobals();

  const [activeImage, setActiveImage] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [notFound, setNotFound] = useState<boolean>(false);

  useEffect(() => {
    setChosenProduct(null); // oldingi mahsulot bir lahza ko'rinib qolmasin
    setActiveImage(0);
    setQuantity(1);
    setNotFound(false);

    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => {
        console.log(err);
        setNotFound(true);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  if (notFound) {
    return (
      <Container className="chosen-product">
        <Box className="no-data">Product not found!</Box>
        <NavLink to="/products" className="back-link">
          <ArrowBackIcon /> Back to products
        </NavLink>
      </Container>
    );
  }

  if (!chosenProduct) return <Box className="chosen-product" />;

  /** HANDLERS **/
  const decreaseHandler = () => setQuantity((prev) => Math.max(1, prev - 1));
  const increaseHandler = () =>
    setQuantity((prev) => Math.min(chosenProduct.productLeftCount, prev + 1));

  const onSale = chosenProduct.productDiscount > 0;
  const salePrice = getSalePrice(
    chosenProduct.productPrice,
    chosenProduct.productDiscount
  );

  const addToBasketHandler = () => {
    // Chegirmali mahsulot faqat login qilgan a'zolar uchun
    if (onSale && !authMember) {
      sweetErrorHandling(new Error(Messages.error2)).then();
      return;
    }
    onAdd({
      _id: chosenProduct._id,
      quantity,
      name: chosenProduct.productName,
      price: salePrice,
      image: chosenProduct.productImages[0],
    });
  };

  return (
    <div className="chosen-product">
      <Container>
        <NavLink to="/products" className="back-link">
          <ArrowBackIcon /> Back to products
        </NavLink>

        <Stack className="chosen-wrap" direction="row">
          <Stack className="gallery">
            <Box className="main-image">
              <img
                src={`${serverApi}/${chosenProduct.productImages[activeImage]}`}
                alt={chosenProduct.productName}
              />
            </Box>
            {chosenProduct.productImages.length > 1 ? (
              <Stack className="thumbs" direction="row">
                {chosenProduct.productImages.map((image, index) => (
                  <button
                    key={image}
                    className={`thumb ${activeImage === index ? "active" : ""}`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Image ${index + 1}`}
                  >
                    <img src={`${serverApi}/${image}`} alt="" />
                  </button>
                ))}
              </Stack>
            ) : null}
          </Stack>

          <Stack className="info">
            <Stack className="info-top" direction="row">
              <span className="info-collection">
                {chosenProduct.productCollection} · {chosenProduct.productType}
              </span>
              <span className="info-views">
                <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />{" "}
                {chosenProduct.productViews}
              </span>
            </Stack>

            {chosenProduct.productBrand ? (
              <Box className="info-brand">{chosenProduct.productBrand}</Box>
            ) : null}
            <Box className="info-name">{chosenProduct.productName}</Box>
            <Stack className="info-price" direction="row">
              ₩{salePrice.toLocaleString()}
              {onSale ? (
                <>
                  <s className="old-price">
                    ₩{chosenProduct.productPrice.toLocaleString()}
                  </s>
                  <span className="sale-chip">-{chosenProduct.productDiscount}%</span>
                </>
              ) : null}
            </Stack>

            <Box className="info-desc">
              {chosenProduct.productDesc ? chosenProduct.productDesc : "No description"}
            </Box>

            <Stack className="info-row" direction="row">
              <span className="info-label">Size</span>
              <Chip className="info-size" label={chosenProduct.productSize} />
            </Stack>

            <Stack className="info-row" direction="row">
              <span className="info-label">Stock</span>
              <span className={chosenProduct.productLeftCount > 0 ? "in-stock" : "out-stock"}>
                {chosenProduct.productLeftCount > 0
                  ? `${chosenProduct.productLeftCount} left`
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

              <Button
                variant="contained"
                className="add-basket-button"
                disabled={chosenProduct.productLeftCount === 0}
                onClick={addToBasketHandler}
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
