import { ChangeEvent, KeyboardEvent, useEffect, useState } from "react";
import { Box, Button, Container, Pagination, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useHistory, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createSelector, Dispatch } from "@reduxjs/toolkit";
import ProductCard from "../../components/productCard";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { CartItem } from "../../../lib/types/search";
import { getSalePrice, serverApi } from "../../../lib/config";
import ProductService from "../../services/ProductService";
import { setProducts } from "./slice";
import { retrieveProducts } from "./selector";

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});

const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));

type SortOrder = "createdAt" | "productPrice" | "productViews";

const LIMIT = 8;

const collections: Array<ProductCollection | "ALL"> = [
  "ALL",
  ProductCollection.FOOTBALL,
  ProductCollection.BASKETBALL,
  ProductCollection.FITNESS,
  ProductCollection.TENNIS,
];

const sortOptions: Array<{ value: SortOrder; label: string }> = [
  { value: "createdAt", label: "New" },
  { value: "productPrice", label: "Price" },
  { value: "productViews", label: "Views" },
];

// URL'dagi ?collection=FOOTBALL qiymatini o'qiydi (noto'g'ri bo'lsa — hammasi)
const readCollection = (search: string): ProductCollection | undefined => {
  const value = new URLSearchParams(search).get("collection");
  return Object.values(ProductCollection).includes(value as ProductCollection)
    ? (value as ProductCollection)
    : undefined;
};

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products(props: ProductsProps) {
  const { onAdd } = props;
  const { setProducts } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever);
  const history = useHistory();
  const location = useLocation();

  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: LIMIT,
    order: "createdAt",
    search: "",
    productCollection: readCollection(location.search),
  });
  const [searchText, setSearchText] = useState<string>("");

  // productSearch o'zgargan zahoti backend'dan yangi ro'yxat olinadi
  useEffect(() => {
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productSearch]);

  // URL'dagi kolleksiya o'zgarsa (Shop by sport, Orqaga tugmasi) — filtrni yangilaymiz
  useEffect(() => {
    const collection = readCollection(location.search);
    if (collection !== productSearch.productCollection) {
      setProductSearch({ ...productSearch, page: 1, productCollection: collection });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  // qidiruv maydoni tozalansa, filtr ham olib tashlanadi
  useEffect(() => {
    if (searchText === "" && productSearch.search) {
      setProductSearch({ ...productSearch, search: "", page: 1 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  /** HANDLERS **/
  const searchCollectionHandler = (value: ProductCollection | "ALL") => {
    // filtr URL'ga yoziladi: sahifani ulashish va Orqaga tugmasi ham ishlaydi
    history.push(value === "ALL" ? "/products" : `/products?collection=${value}`);
  };

  const searchOrderHandler = (order: SortOrder) => {
    setProductSearch({ ...productSearch, page: 1, order });
  };

  const searchProductHandler = () => {
    setProductSearch({ ...productSearch, page: 1, search: searchText.trim() });
  };

  const searchKeyHandler = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") searchProductHandler();
  };

  const paginationHandler = (e: ChangeEvent<unknown>, value: number) => {
    setProductSearch({ ...productSearch, page: value });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chooseProductHandler = (id: string) => {
    history.push(`/products/${id}`);
  };

  const activeCollection = productSearch.productCollection ?? "ALL";

  // backend jami sonni qaytarmaydi: sahifa to'la kelsa, keyingi sahifa ham bo'lishi mumkin
  const pageCount =
    products.length === productSearch.limit
      ? productSearch.page + 1
      : productSearch.page;

  return (
    <div className="products">
      <Container>
        <Stack className="products-head" direction="row">
          <Box className="page-title">
            All <span>gear</span>
          </Box>
          <Box className="search-box">
            <input
              type="search"
              placeholder="Search products"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={searchKeyHandler}
            />
            <button className="search-button" onClick={searchProductHandler} aria-label="Search">
              <SearchIcon />
            </button>
          </Box>
        </Stack>

        <Stack className="products-filter" direction="row">
          <Stack className="collection-tabs" direction="row">
            {collections.map((item) => (
              <button
                key={item}
                className={`filter-chip ${activeCollection === item ? "active" : ""}`}
                onClick={() => searchCollectionHandler(item)}
              >
                {item}
              </button>
            ))}
          </Stack>

          <Stack className="sort-box" direction="row">
            <span className="sort-label">Sort by</span>
            {sortOptions.map((item) => (
              <Button
                key={item.value}
                className={`sort-button ${productSearch.order === item.value ? "active" : ""}`}
                onClick={() => searchOrderHandler(item.value)}
              >
                {item.label}
              </Button>
            ))}
          </Stack>
        </Stack>

        <Box className="result-count">Page {productSearch.page}</Box>

        {products.length !== 0 ? (
          <Box className="product-grid">
            {products.map((product: Product) => (
              <ProductCard
                key={product._id}
                name={product.productName}
                price={product.productPrice}
                discount={product.productDiscount}
                image={`${serverApi}/${product.productImages[0]}`}
                collection={product.productCollection}
                size={product.productSize}
                views={product.productViews}
                onClick={() => chooseProductHandler(product._id)}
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
          <Box className="no-data">Products are not available!</Box>
        )}

        {pageCount > 1 ? (
          <Stack className="pagination-box">
            <Pagination
              count={pageCount}
              page={productSearch.page}
              onChange={paginationHandler}
              shape="rounded"
              size="large"
            />
          </Stack>
        ) : null}
      </Container>
    </div>
  );
}
