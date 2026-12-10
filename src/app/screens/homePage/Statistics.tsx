import { Box, Container, Stack } from "@mui/material";

const stats = [
  { value: "120+", label: "Products" },
  { value: "4", label: "Sport categories" },
  { value: "2 000+", label: "Happy players" },
  { value: "50K₩", label: "Free delivery from" },
];

export default function Statistics() {
  return (
    <div className="static-frame">
      <Container>
        <Stack className="info">
          {stats.map((item, index) => (
            <Stack className="static-box" key={item.label}>
              <Box className="static-num">{item.value}</Box>
              <Box className="static-text">{item.label}</Box>
              {index !== stats.length - 1 ? <span className="static-divider" /> : null}
            </Stack>
          ))}
        </Stack>
      </Container>
    </div>
  );
}
