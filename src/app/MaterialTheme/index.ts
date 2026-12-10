import { createTheme } from "@mui/material/styles";
import { common } from "@mui/material/colors";
import shadow from "./shadow";
import typography from "./typography";

/**
 * SPORTZONE THEME
 */
const light = {
  palette: {
    mode: "light",
    background: {
      default: "#f4f4f2",
      paper: common.white,
    },
    primary: {
      main: "#c6ff00", // neon-yashil: asosiy aksent (tugmalar, badge)
      contrastText: "#0b0b0b",
    },
    secondary: {
      main: "#0b0b0b", // qora: ikkinchi darajali tugmalar
      contrastText: common.white,
    },
    text: {
      primary: "#0b0b0b",
      secondary: "#5c5c5c",
    },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          height: "100%",
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { height: "100%" },
        body: { background: "#f4f4f2", height: "100%", minHeight: "100%" },
      },
    },
  },
  shadow,
  typography,
};

let theme = createTheme(light as any);
theme = createTheme(theme, {
  components: {
    MuiContainer: {
      styleOverrides: {
        maxWidthLg: {
          [theme.breakpoints.up("lg")]: {
            maxWidth: "1300px",
          },
        },
      },
    },
  },
});

export default theme;
