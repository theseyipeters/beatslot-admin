import { createTheme } from "@mantine/core";

export const theme = createTheme({
  white: "#F6F6F6",
  black: "#090909",
  colors: {
    brand: Array(10).fill("#BA0000") as [
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
      string,
    ],
    dark: [
      "#ffffff",
      "#BA0000",
      "#BA0000",
      "#F6F6F6",
      "#262626",
      "#BA0000",
      "#000000",
      "#090909",
      "#000000",
      "#F6F6F6",
    ],
  },
  defaultRadius: 8,
  primaryShade: {
    light: 6,
    dark: 8,
  },
  primaryColor: "brand",
  focusClassName: "none",
  focusRing: "never",
});
