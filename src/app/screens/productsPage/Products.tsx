import { ChangeEvent, useMemo, useState } from "react";
import { Box, Button, Container, Pagination, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useHistory } from "react-router-dom";
import ProductCard from "../../components/productCard";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { mockProducts } from "./mockProducts";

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

export default function Products() {
  const history = useHistory();
  const [collection, setCollection] = useState<ProductCollection | "ALL">("ALL");
  const [order, setOrder] = useState<SortOrder>("createdAt");
  const [searchText, setSearchText] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  /**
   * Hozircha filtrlash brauzerda bajariladi.
   * 17-bosqichda bu ishni backend qiladi: ?order=...&page=...&limit=...&productCollection=...&search=...
   */
  const filtered = useMemo(() => {
    const search = searchText.trim().toLowerCase();
    return mockProducts
      .filter((p) => collection === "ALL" || p.productCollection === collection)
      .filter((p) => !search || p.productName.toLowerCase().includes(search))
      .sort((a, b) => {
        if (order === "productPrice") return a.productPrice - b.productPrice;
        if (order === "productViews") return b.productViews - a.productViews;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [collection, order, searchText]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / LIMIT));
  const pageItems = filtered.slice((page - 1) * LIMIT, page * LIMIT);

  /** HANDLERS **/
  const searchHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
    setPage(1);
  };

  const collectionHandler = (value: ProductCollection | "ALL") => {
    setCollection(value);
    setPage(1);
  };

  const orderHandler = (value: SortOrder) => {
    setOrder(value);
    setPage(1);
  };

  const paginationHandler = (e: ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chooseProductHandler = (id: string) => {
    history.push(`/products/${id}`);
  };

  return (
    <div className="products">
      <Container>
        <Stack className="products-head" direction="row">
          <Box className="page-title">
            All <span>gear</span>
          </Box>
          <Box className="search-box">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search products"
              value={searchText}
              onChange={searchHandler}
            />
          </Box>
        </Stack>

        <Stack className="products-filter" direction="row">
          <Stack className="collection-tabs" direction="row">
            {collections.map((item) => (
              <button
                key={item}
                className={`filter-chip ${collection === item ? "active" : ""}`}
                onClick={() => collectionHandler(item)}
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
                className={`sort-button ${order === item.value ? "active" : ""}`}
                onClick={() => orderHandler(item.value)}
              >
                {item.label}
              </Button>
            ))}
          </Stack>
        </Stack>

        <Box className="result-count">{filtered.length} products</Box>

        {pageItems.length !== 0 ? (
          <Box className="product-grid">
            {pageItems.map((product) => (
              <ProductCard
                key={product._id}
                name={product.productName}
                price={product.productPrice}
                image={product.productImages[0]}
                collection={product.productCollection}
                size={product.productSize}
                views={product.productViews}
                onClick={() => chooseProductHandler(product._id)}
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
              page={page}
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
