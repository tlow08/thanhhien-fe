"use client"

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

const NewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const newsItems = [
    {
      id: 1,
      title: "Cập Nhật Công Nghệ Bếp Mới Nhất 2025",
      image: "https://afamilycdn.com/zoom/480_300/150157425591193600/2025/5/21/avatar1747804314170-1747804314313947338233-0-45-315-549-crop-174780433143538779809.png",
      summary: "Khám phá những cải tiến mới nhất trong công nghệ bếp hiện đại, tiết kiệm năng lượng và an toàn.",
      date: "01/09/2025",
      url: "/news/technology-update-2025",
    },
    {
      id: 2,
      title: "Mẹo Chọn Bếp Phù Hợp Cho Gia Đình",
      image: "https://bizweb.dktcdn.net/100/427/122/articles/bep-tu-don-1619-kalpen-6.jpg?v=1697104886827",
      summary: "Hướng dẫn chi tiết giúp bạn chọn loại bếp phù hợp với nhu cầu và không gian bếp.",
      date: "02/09/2025",
      url: "/news/choose-kitchen-appliance",
    },
    {
      id: 3,
      title: "Xu Hướng Thiết Kế Nhà Bếp 2025",
      image: "https://tubepdep.studio/wp-content/uploads/2021/07/thi-cong-noi-that-tan-binh.jpg",
      summary: "Những xu hướng thiết kế nhà bếp mới nhất mang lại sự tiện nghi và thẩm mỹ.",
      date: "03/09/2025",
      url: "/news/kitchen-design-trends",
    },
    {
      id: 4,
      title: "Cách Bảo Trì Bếp Gas Hiệu Quả",
      image: "https://german.vn/uploads/images/tin-tuc--577238257.jpg",
      summary: "Học cách bảo trì bếp gas để tăng độ bền và đảm bảo an toàn khi sử dụng.",
      date: "04/09/2025",
      url: "/news/gas-stove-maintenance",
    },
    {
      id: 5,
      title: "Ưu Đãi Đặc Biệt Tháng 9",
      image: "https://cdn-images.vtv.vn/zoom/554_346/2022/10/13/photo-6-1665659384087709281521-crop-16656595627271785369600.jpg",
      summary: "Nhanh tay nhận ưu đãi lên đến 30% cho các sản phẩm bếp trong tháng này!",
      date: "05/09/2025",
      url: "/news/september-promotion",
    },
    {
      id: 6,
      title: "Công Thức Nấu Ăn Với Bếp Từ",
      image: "https://rinnai-rongviet.com.vn/files/news/rj-554s-sv-bep-gas-nhap-khau-tu-nhat-ban-2p6gzyy1.jpg",
      summary: "Khám phá các công thức nấu ăn ngon miệng, dễ làm với bếp từ hiện đại.",
      date: "06/09/2025",
      url: "/news/induction-cooking-recipes",
    },
  ]

  // Determine items per view based on screen size
  const isXs = useMediaQuery("(max-width:600px)")
  const isSm = useMediaQuery("(min-width:600px) and (max-width:900px)")
  const isMd = useMediaQuery("(min-width:900px) and (max-width:1200px)")
  const itemsPerView = isXs ? 1 : isSm ? 1 : isMd ? 2 : 3
  const maxIndex = Math.max(0, newsItems.length - itemsPerView)

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.default", py: { xs: 2, md: 4 } }}>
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
              Tin Tức Mới Nhất
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mt: 1,
                fontSize: { xs: "0.8rem", md: "0.875rem" },
              }}
            >
              Cập nhật những tin tức mới nhất về công nghệ bếp và ưu đãi hấp dẫn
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

            {/* News Slider */}
            <Box sx={{ overflow: "hidden" }}>
              <Box
                sx={{
                  display: "flex",
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                  transition: "transform 0.3s ease-in-out",
                  gap: { xs: 1, sm: 2 },
                }}
              >
                {newsItems.map((news) => (
                  <Box
                    key={news.id}
                    sx={{
                      minWidth: `calc(${100 / itemsPerView}% - ${(itemsPerView - 1) * 8 / itemsPerView}px)`,
                      flexShrink: 0,
                    }}
                  >
                    <Card
                      sx={{
                        height: "100%",
                        cursor: "pointer",
                        transition: "all 0.3s ease",
                        border: "2px solid transparent",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 12px 24px rgba(225, 29, 72, 0.15)",
                          border: "2px solid primary.main",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          height: { xs: 150, sm: 180, md: 200 },
                          backgroundImage: `url(${news.image})`,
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
                            bottom: 16,
                            left: 16,
                            right: 16,
                            zIndex: 1,
                            color: "white",
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: "bold",
                              mb: 0.5,
                              fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
                            }}
                          >
                            {news.title}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              opacity: 0.9,
                              fontSize: { xs: "0.7rem", md: "0.8rem" },
                            }}
                          >
                            {news.date}
                          </Typography>
                        </Box>
                      </Box>

                      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "text.secondary",
                            lineHeight: 1.6,
                            textAlign: "center",
                            mb: 2,
                            fontSize: { xs: "0.8rem", md: "0.875rem" },
                          }}
                        >
                          {news.summary}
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
                          href={news.url}
                        >
                          Xem Thêm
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

export default NewsSection