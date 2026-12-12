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

  // Chegirmali mahsulot yo'q bo'lsa banner ko'rsatilmaydi
  if (!dealProduct) return null;

  const salePrice = getSalePrice(
    dealProduct.productPrice,
    dealProduct.productDiscount
  );

  /** HANDLERS **/
  const dealHandler = async () => {
    // Aksiya faqat ro'yxatdan o'tgan a'zolar uchun
    if (!authMember) {
      await sweetErrorHandling(new Error(Messages.error2));
      setLoginOpen(true);
      return;
    }
    history.push(`/products/${dealProduct._id}`);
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
              training <span>-{dealProduct.productDiscount}%</span>
            </Box>
            <Box className="ads-desc">
              {dealProduct.productName}: now{" "}
              <b>₩{salePrice.toLocaleString()}</b>{" "}
              <s>₩{dealProduct.productPrice.toLocaleString()}</s>. Log in and
              grab it before it is gone.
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
              src={`${serverApi}/${dealProduct.productImages[0]}`}
              alt={dealProduct.productName}
            />
          </Box>
          <Box className="ads-big-txt">SALE</Box>
        </Stack>
      </Container>
    </div>
  );
}
