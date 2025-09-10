import React, { useState } from "react"
import { Box, Typography, Card, CardContent, IconButton, Button, createTheme, ThemeProvider, useMediaQuery } from "@mui/material"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"

const kitchenTheme = createTheme({
  palette: {
    primary: {
      main: "#e11d48",
      dark: "#be123c",
      light: "#fdf2f8",
    },
    secondary: {
      main: "#f59e0b",
      dark: "#d97706",
      light: "#fef3c7",
    },
    text: {
      primary: "#1f2937",
      secondary: "#6b7280",
    },
    background: {
      default: "#ffffff",
      paper: "#fafafa",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 800,
      fontSize: "1.5rem",
      background: "linear-gradient(135deg, #e11d48 0%, #f59e0b 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      letterSpacing: "-0.025em",
      "@supports not (-webkit-background-clip: text)": {
        color: "#e11d48",
        background: "none",
      },
    },
    h5: {
      fontWeight: 700,
      color: "#1f2937",
    },
    body2: {
      fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9rem" },
      fontWeight: 500,
    },
    button: {
      fontWeight: 600,
      letterSpacing: "0.025em",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "12px",
          padding: { xs: "8px 16px", md: "10px 20px" },
          fontSize: { xs: "0.85rem", md: "0.9rem" },
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          fontWeight: 600,
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 6px 16px rgba(225, 29, 72, 0.2)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 6px 16px rgba(225, 29, 72, 0.15)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 12px 32px rgba(225, 29, 72, 0.15)",
          },
        },
      },
    },
  },
})

const LocationsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const locations = [
    {
      id: 1,
      name: "Cửa Hàng Quận 1",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      address: "123 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh, Việt Nam",
      phone: "(+84) 123 456 789",
      url: "https://maps.google.com/?q=123+Le+Loi,+District+1,+Ho+Chi+Minh+City,+Vietnam",
    },
    {
      id: 2,
      name: "Cửa Hàng Quận 7",
      image: "https://bizweb.dktcdn.net/100/427/122/articles/bep-tu-don-1619-kalpen-6.jpg?v=1697104886827",
      address: "456 Đường Nguyễn Hữu Thọ, Quận 7, TP. Hồ Chí Minh, Việt Nam",
      phone: "(+84) 987 654 321",
      url: "https://maps.google.com/?q=456+Nguyen+Huu+Tho,+District+7,+Ho+Chi+Minh+City,+Vietnam",
    },
    {
      id: 3,
      name: "Cửa Hàng Hà Nội",
      image: "https://tubepdep.studio/wp-content/uploads/2021/07/thi-cong-noi-that-tan-binh.jpg",
      address: "789 Phố Hai Bà Trưng, Quận Hoàn Kiếm, Hà Nội, Việt Nam",
      phone: "(+84) 234 567 890",
      url: "https://maps.google.com/?q=789+Hai+Ba+Trung,+Hoan+Kiem,+Hanoi,+Vietnam",
    },
    {
      id: 4,
      name: "Cửa Hàng Đà Nẵng",
      image: "https://german.vn/uploads/images/tin-tuc--577238257.jpg",
      address: "321 Đường Nguyễn Văn Linh, Quận Thanh Khê, Đà Nẵng, Việt Nam",
      phone: "(+84) 345 678 901",
      url: "https://maps.google.com/?q=321+Nguyen+Van+Linh,+Thanh+Khe,+Da+Nang,+Vietnam",
    },
    {
      id: 5,
      name: "Cửa Hàng Cần Thơ",
      image: "https://cdn-images.vtv.vn/zoom/554_346/2022/10/13/photo-6-1665659384087709281521-crop-16656595627271785369600.jpg",
      address: "654 Đường 30/4, Quận Ninh Kiều, Cần Thơ, Việt Nam",
      phone: "(+84) 456 789 012",
      url: "https://maps.google.com/?q=654+30/4,+Ninh+Kieu,+Can+Tho,+Vietnam",
    },
  ]

  // Determine items per view based on screen size
  const isXs = useMediaQuery("(max-width:600px)")
  const isSm = useMediaQuery("(min-width:600px) and (max-width:960px)")
  const isMd = useMediaQuery("(min-width:960px) and (max-width:1280px)")
  const itemsPerView = isXs ? 1 : isSm ? 1 : isMd ? 2 : 3
  const maxIndex = Math.max(0, locations.length - itemsPerView)

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.default", py: { xs: 2, sm: 3, md: 6 } }}>
        <Box sx={{ maxWidth: "lg", mx: "auto", px: { xs: 1, sm: 2, md: 3 } }}>
          {/* Section Header */}
          <Box sx={{ textAlign: "center", mb: { xs: 3, sm: 4, md: 6 } }}>
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: "1.25rem", sm: "1.5rem", md: "2rem" },
                mb: { xs: 1, md: 2 },
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: "-8px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: { xs: "40px", md: "60px" },
                  height: "3px",
                  bgcolor: "primary.main",
                  borderRadius: "2px",
                },
              }}
            >
              Các Cơ Sở Của Kitchen Pro
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mt: 1,
                fontSize: { xs: "0.8rem", sm: "0.875rem", md: "1rem" },
                maxWidth: { xs: "90%", sm: "600px" },
                mx: "auto",
                lineHeight: 1.5,
              }}
            >
              Ghé thăm các cửa hàng của chúng tôi để trải nghiệm các sản phẩm bếp gas, bếp từ và thiết bị nhà bếp hiện đại.
            </Typography>
          </Box>

          {/* Slider Container */}
          <Box sx={{ position: "relative" }}>
            {/* Navigation Buttons */}
            <IconButton
              onClick={prevSlide}
              disabled={currentIndex === 0}
              sx={{
                position: "absolute",
                left: { xs: -8, sm: -12, md: -16 },
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
                bgcolor: "primary.main",
                color: "white",
                width: { xs: 32, sm: 36, md: 40 },
                height: { xs: 32, sm: 36, md: 40 },
                "&:hover": { bgcolor: "primary.dark" },
                "&:disabled": { bgcolor: "background.paper", color: "text.secondary" },
              }}
            >
              <ChevronLeft fontSize={isXs ? "small" : "medium"} />
            </IconButton>

            <IconButton
              onClick={nextSlide}
              disabled={currentIndex === maxIndex}
              sx={{
                position: "absolute",
                right: { xs: -8, sm: -12, md: -16 },
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
                bgcolor: "primary.main",
                color: "white",
                width: { xs: 32, sm: 36, md: 40 },
                height: { xs: 32, sm: 36, md: 40 },
                "&:hover": { bgcolor: "primary.dark" },
                "&:disabled": { bgcolor: "background.paper", color: "text.secondary" },
              }}
            >
              <ChevronRight fontSize={isXs ? "small" : "medium"} />
            </IconButton>

            {/* Locations Slider */}
            <Box sx={{ overflow: "hidden" }}>
              <Box
                sx={{
                  display: "flex",
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                  transition: "transform 0.3s ease-in-out",
                  gap: { xs: 1, sm: 2, md: 3 },
                }}
              >
                {locations.map((location) => (
                  <Box
                    key={location.id}
                    sx={{
                      minWidth: `calc(${100 / itemsPerView}% - ${(itemsPerView - 1) * (isXs ? 8 : isSm ? 16 : 24) / itemsPerView}px)`,
                      flexShrink: 0,
                    }}
                  >
                    <Card
                      sx={{
                        height: "100%",
                        cursor: "pointer",
                        border: `2px solid ${kitchenTheme.palette.primary.light}`,
                        "&:hover": {
                          transform: "translateY(-4px)",
                          border: `2px solid ${kitchenTheme.palette.primary.main}`,
                          boxShadow: "0 12px 32px rgba(225, 29, 72, 0.15)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          height: { xs: 140, sm: 160, md: 180, lg: 200 },
                          backgroundImage: `url(${location.image})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                          position: "relative",
                          "&::after": {
                            content: '""',
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            position: "absolute",
                            bottom: 12,
                            left: 12,
                            right: 12,
                            zIndex: 1,
                            color: "white",
                          }}
                        >
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: "bold",
                              mb: 0.5,
                              color: "white",
                              fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem", lg: "1.25rem" },
                            }}
                          >
                            {location.name}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              opacity: 0.9,
                              fontSize: { xs: "0.7rem", sm: "0.75rem", md: "0.8rem" },
                            }}
                          >
                            {location.phone}
                          </Typography>
                        </Box>
                      </Box>

                      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "text.secondary",
                            lineHeight: 1.6,
                            textAlign: "center",
                            mb: 2,
                            fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.9rem" },
                          }}
                        >
                          {location.address}
                        </Typography>
                        <Button
                          variant="contained"
                          sx={{
                            bgcolor: "primary.main",
                            color: "white",
                            "&:hover": { bgcolor: "primary.dark" },
                            width: "100%",
                            fontSize: { xs: "0.8rem", md: "0.9rem" },
                          }}
                          href={location.url}
                          target="_blank"
                        >
                          Ghé Thăm
                        </Button>
                      </CardContent>
                    </Card>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default LocationsSection