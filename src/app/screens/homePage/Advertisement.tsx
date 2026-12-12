import { Box, Button, Container, Stack } from "@mui/material";
import { useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveDealProduct } from "./selector";
import { useGlobals } from "../../hooks/useGlobals";
import { getSalePrice, Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";

/** REDUX SLICE & SELECTOR **/
const dealProductRetriever = createSelector(
  retrieveDealProduct,
  (dealProduct) => ({ dealProduct })
);

interface AdvertisementProps {
  setLoginOpen: (isOpen: boolean) => void;
}

export default function Advertisement(props: AdvertisementProps) {
  const { setLoginOpen } = props;
  const { authMember } = useGlobals();
  const { dealProduct } = useSelector(dealProductRetriever);
  const history = useHistory();

  // Banner doim turadi. Chegirmali mahsulot bo'lsa, uning ma'lumoti chiqadi
  const salePrice = dealProduct
    ? getSalePrice(dealProduct.productPrice, dealProduct.productDiscount)
    : 0;

  /** HANDLERS **/
  const dealHandler = async () => {
    // Aksiya faqat ro'yxatdan o'tgan a'zolar uchun
    if (!authMember) {
      await sweetErrorHandling(new Error(Messages.error2));
      setLoginOpen(true);
      return;
    }
    history.push(dealProduct ? `/products/${dealProduct._id}` : "/products");
  };

  return (
    <div className="ads-frame">
      <Container>
        <Stack className="ads-box" direction="row">
          <Stack className="ads-text">
            <Box className="ads-tag">Members only offer</Box>
            <Box className="ads-title">
              Winter
              <br />
              training <span>-{dealProduct ? dealProduct.productDiscount : 30}%</span>
            </Box>
            <Box className="ads-desc">
              {dealProduct ? (
                <>
                  {dealProduct.productName}: now{" "}
                  <b>₩{salePrice.toLocaleString()}</b>{" "}
                  <s>₩{dealProduct.productPrice.toLocaleString()}</s>. Log in and
                  grab it before it is gone.
                </>
              ) : (
                "Fitness equipment and training wear on sale. Stay in shape all season long."
              )}
            </Box>
            <Button
              variant="contained"
              className="ads-button"
              onClick={dealHandler}
            >
              Grab the deal <span className="btn-arrow">→</span>
            </Button>
          </Stack>
          <Box className="ads-img" onClick={dealHandler}>
            <img
              src={
                dealProduct
                  ? `${serverApi}/${dealProduct.productImages[0]}`
                  : "/img/products/dumbbell-plates.jpg"
              }
              alt={dealProduct ? dealProduct.productName : "Dumbbell"}
            />
          </Box>
          <Box className="ads-big-txt">SALE</Box>
        </Stack>
      </Container>
    </div>
  );
}
