"use client"

import { Box, createTheme, ThemeProvider } from "@mui/material"

const kitchenTheme = createTheme({
  palette: {
    primary: {
      main: "#e11d48", // Red
      dark: "#be123c",
      light: "#fdf2f8",
    },
    secondary: {
      main: "#f59e0b", // Orange
      dark: "#d97706",
      light: "#fef3c7",
    },
    text: {
      primary: "#1f2937", // Black
      secondary: "#6b7280",
    },
    background: {
      default: "#ffffff",
      paper: "#fafafa",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "12px",
          padding: "8px 16px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          fontWeight: 600,
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(225, 29, 72, 0.15)",
          },
        },
      },
    },
  },
})

const AdvertisementBanner = ({ type }) => {
  const bannerConfigs = {
    shipping: {
      bgImage: "https://bizweb.dktcdn.net/100/301/093/themes/973373/assets/men_product_img.jpg?1755231416892",
    },
    warranty: {
      bgImage: "https://file.hstatic.net/200000700229/collection/banner_collection_bu-08_2782d10f2b5647d090b64fbf70ff8321.png",
    },
    support: {
      bgImage: "https://thienkimhome.com/application/upload/products/BANNER-TET-danh-muc44.jpg",
    },
    promotion: {
      bgImage: "https://bizweb.dktcdn.net/100/344/152/collections/banner-giovani-e6e7157f-4750-4cab-9f63-3148084b80c0.jpg?v=1553168202510",
    },
  }

  const config = bannerConfigs[type]

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ py: { xs: 2, md: 3 } }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto", px: { xs: 1, sm: 2 } }}>
          <Box
            sx={{
              position: "relative",
              height: { xs: 150, sm: 200, md: 250, lg: 300 },
              borderRadius: { xs: 2, sm: 3 },
              overflow: "hidden",
              backgroundImage: `url(${config.bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              cursor: "pointer",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.02)",
                boxShadow: "0 12px 24px rgba(225, 29, 72, 0.15)",
              },
            }}
          />
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default AdvertisementBanner