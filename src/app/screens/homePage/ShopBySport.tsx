import { Box, Container, Stack } from "@mui/material";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import { NavLink } from "react-router-dom";
import { ProductCollection } from "../../../lib/enums/product.enum";

const sports = [
  { title: "Football", collection: ProductCollection.FOOTBALL, count: "32 items", image: "/img/products/football-ball-ucl-madrid.jpg", className: "tile-football" },
  { title: "Basketball", collection: ProductCollection.BASKETBALL, count: "24 items", image: "/img/products/basketball-ball-nba.jpg", className: "tile-basketball" },
  { title: "Fitness", collection: ProductCollection.FITNESS, count: "38 items", image: "/img/products/dumbbell-hex.jpg", className: "tile-fitness" },
  { title: "Tennis", collection: ProductCollection.TENNIS, count: "18 items", image: "/img/products/tennis-racket-ball.jpg", className: "tile-tennis" },
];

export default function ShopBySport() {
  return (
    <div className="sport-frame">
      <Container>
        <Stack className="section-head" direction="row">
          <Box className="section-title">
            Shop by <span>sport</span>
          </Box>
          <NavLink to="/products" className="section-link">
            View all <ArrowOutwardIcon sx={{ fontSize: 18 }} />
          </NavLink>
        </Stack>

        <Box className="sport-grid">
          {sports.map((sport) => (
            <NavLink to={`/products?collection=${sport.collection}`} key={sport.title} className={`sport-tile ${sport.className}`}>
              <Box className="tile-text">
                <Box className="tile-title">{sport.title}</Box>
                <Box className="tile-count">{sport.count}</Box>
              </Box>
              <img src={sport.image} alt={sport.title} />
              <span className="tile-arrow">
                <ArrowOutwardIcon />
              </span>
            </NavLink>
          ))}
        </Box>
      </Container>
    </div>
  );
}
