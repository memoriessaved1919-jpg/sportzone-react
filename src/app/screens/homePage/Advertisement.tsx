import { Box, Button, Container, Stack } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function Advertisement() {
  return (
    <div className="ads-frame">
      <Container>
        <Stack className="ads-box" direction="row">
          <Stack className="ads-text">
            <Box className="ads-tag">Limited offer</Box>
            <Box className="ads-title">
              Winter
              <br />
              training <span>-30%</span>
            </Box>
            <Box className="ads-desc">
              Fitness equipment and training wear on sale. Stay in shape all
              season long.
            </Box>
            <NavLink to="/products">
              <Button variant="contained" className="ads-button">
                Grab the deal <span className="btn-arrow">→</span>
              </Button>
            </NavLink>
          </Stack>
          <Box className="ads-img">
            <img src="/img/products/dumbbell-plates.jpg" alt="Dumbbell" />
          </Box>
          <Box className="ads-big-txt">SALE</Box>
        </Stack>
      </Container>
    </div>
  );
}
