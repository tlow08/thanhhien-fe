"use client"

import { useState, useEffect } from "react"
import { Box, Typography, createTheme, ThemeProvider, IconButton, useMediaQuery } from "@mui/material"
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
    body2: {
      fontSize: "0.875rem",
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
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(225, 29, 72, 0.1)",
          },
        },
      },
    },
  },
})

const BrandShowcaseSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const brands = [
    {
      id: 1,
      name: "Rinnai",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu6SJ7PORmWuHDfFonPjUwIfSBjldKy52hXw&s",
      description: "Thương hiệu bếp gas hàng đầu Nhật Bản",
    },
    {
      id: 2,
      name: "Electrolux",
      logo: "https://cdn.tgdd.vn//News/0//thuong-hieu-electrolux-cua-nuoc-nao-co-tot-khong-1-730x344.jpg",
      description: "Thiết bị bếp cao cấp từ Thụy Điển",
    },
    {
      id: 3,
      name: "Bosch",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bosch-logo.svg/1280px-Bosch-logo.svg.png",
      description: "Công nghệ bếp từ tiên tiến từ Đức",
    },
    {
      id: 4,
      name: "Panasonic",
      logo: "https://logos-world.net/wp-content/uploads/2023/03/Panasonic-Logo.jpg",
      description: "Đa dạng sản phẩm bếp chất lượng cao",
    },
    {
      id: 5,
      name: "Sunhouse",
      logo: "https://upload.wikimedia.org/wikipedia/vi/e/ed/Logo_cong_ty_sunhouse.png",
      description: "Thương hiệu bếp uy tín tại Việt Nam",
    },
    {
      id: 6,
      name: "Kangaroo",
      logo: "https://kangaroo.vn/wp-content/uploads/2017/10/18_68.jpg",
      description: "Bếp từ và phụ kiện hiện đại",
    },
    {
      id: 7,
      name: "Bluestone",
      logo: "https://cdn11.dienmaycholon.vn/filewebdmclnew/public/userupload/files/news/gia-dung/BLUEST~1.JPG",
      description: "Thiết bị bếp thông minh",
    },
    {
      id: 8,
      name: "Malloca",
      logo: "https://beproyal.com/wp-content/uploads/2021/03/logo-malloca.jpg",
      description: "Bếp gas an toàn, tiết kiệm",
    },
  ]

  // Determine items per view based on screen size
  const isXs = useMediaQuery("(max-width:600px)")
  const isSm = useMediaQuery("(min-width:600px) and (max-width:900px)")
  const isMd = useMediaQuery("(min-width:900px) and (max-width:1200px)")
  const itemsPerView = isXs ? 1 : isSm ? 2 : isMd ? 3 : 4
  const maxIndex = Math.max(0, brands.length - itemsPerView)

  // Auto-scroll effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (brands.length - itemsPerView + 1))
    }, 3000)
    return () => clearInterval(timer)
  }, [brands.length, itemsPerView])

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.paper", py: { xs: 2, md: 4 } }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto", px: { xs: 1, sm: 2 } }}>
          {/* Section Header */}
          <Box sx={{ textAlign: "center", mb: { xs: 2, md: 4 } }}>
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: "1.25rem", sm: "1.5rem", md: "2rem" },
                mb: 1,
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
                },
              }}
            >
              Thương Hiệu Uy Tín
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mt: 1,
                fontSize: { xs: "0.8rem", md: "0.875rem" },
              }}
            >
              Đối tác với các thương hiệu hàng đầu thế giới
            </Typography>
          </Box>

          {/* Brand Slider */}
          <Box sx={{ position: "relative" }}>
            {/* Navigation Buttons */}
            <IconButton
              onClick={prevSlide}
              disabled={currentIndex === 0}
              sx={{
                position: "absolute",
                left: { xs: -12, sm: -16, md: -20 },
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
                right: { xs: -12, sm: -16, md: -20 },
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

            {/* Slider Content */}
            <Box sx={{ overflow: "hidden" }}>
              <Box
                sx={{
                  display: "flex",
                  gap: { xs: 1, sm: 2, md: 3 },
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                  transition: "transform 0.5s ease-in-out",
                }}
              >
                {brands.map((brand) => (
                  <Box
                    key={brand.id}
                    sx={{
                      minWidth: `calc(${100 / itemsPerView}% - ${(itemsPerView - 1) * 8 / itemsPerView}px)`,
                      flexShrink: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      p: { xs: 2, md: 3 },
                      bgcolor: "background.default",
                      borderRadius: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 8px 24px rgba(225, 29, 72, 0.15)",
                        border: "2px solid primary.main",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 80, sm: 100, md: 120 },
                        height: { xs: 50, sm: 60, md: 80 },
                        backgroundImage: `url(${brand.logo})`,
                        backgroundSize: "contain",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        mb: { xs: 1, md: 2 },
                        // filter: "grayscale(100%)",
                        transition: "filter 0.3s ease",
                        "&:hover": {
                          filter: "grayscale(0%)",
                        },
                      }}
                    />
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "600",
                        color: "primary.main",
                        mb: 0.5,
                        textAlign: "center",
                        fontSize: { xs: "0.9rem", sm: "0.95rem", md: "1rem" },
                      }}
                    >
                      {brand.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        textAlign: "center",
                        lineHeight: 1.4,
                        fontSize: { xs: "0.75rem", md: "0.875rem" },
                      }}
                    >
                      {brand.description}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* Brand Statistics */}
          <Box
            sx={{
              mt: { xs: 4, md: 6 },
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "center",
              alignItems: { xs: "center", sm: "flex-start" },
              gap: { xs: 2, sm: 4 },
              flexWrap: "wrap",
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  color: "primary.main",
                  mb: 1,
                  fontSize: { xs: "1.5rem", md: "2rem" },
                }}
              >
                50+
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontSize: { xs: "0.8rem", md: "0.875rem" },
                }}
              >
                Thương hiệu đối tác
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  color: "primary.main",
                  mb: 1,
                  fontSize: { xs: "1.5rem", md: "2rem" },
                }}
              >
                1000+
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontSize: { xs: "0.8rem", md: "0.875rem" },
                }}
              >
                Sản phẩm chính hãng
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  color: "primary.main",
                  mb: 1,
                  fontSize: { xs: "1.5rem", md: "2rem" },
                }}
              >
                15+
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                  fontSize: { xs: "0.8rem", md: "0.875rem" },
                }}
              >
                Năm kinh nghiệm
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default BrandShowcaseSlider