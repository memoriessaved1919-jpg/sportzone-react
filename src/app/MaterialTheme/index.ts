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
      default: "#f5f6fa",
      paper: common.white,
    },
    primary: {
      main: "#6440fb", // binafsha: tugmalar, havolalar
      contrastText: common.white,
    },
    secondary: {
      main: "#ffd84d", // sariq: urg'u (badge, belgilar)
      contrastText: "#1b1464",
    },
    text: {
      primary: "#1b1464",
      secondary: "#5f6577",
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
        body: { background: "#f5f6fa", height: "100%", minHeight: "100%" },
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
