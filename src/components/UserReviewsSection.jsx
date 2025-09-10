"use client"

import React, { useState } from "react"
import { Box, Typography, Card, CardContent, IconButton, Avatar, Rating, createTheme, ThemeProvider, useMediaQuery } from "@mui/material"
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

const UserReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const reviews = [
    {
      id: 1,
      name: "Nguyễn Văn An",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 5,
      comment: "Sản phẩm bếp gas rất chất lượng, sử dụng tiết kiệm gas và dễ vệ sinh. Rất hài lòng!",
      date: "01/09/2025",
    },
    {
      id: 2,
      name: "Trần Thị Bình",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 4,
      comment: "Bếp từ hiện đại, an toàn và dễ sử dụng. Tuy nhiên, giá hơi cao so với mong đợi.",
      date: "02/09/2025",
    },
    {
      id: 3,
      name: "Lê Hoàng Cường",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 5,
      comment: "Phụ kiện bếp đa dạng, chất lượng tốt, giúp không gian bếp trở nên tiện nghi hơn.",
      date: "03/09/2025",
    },
    {
      id: 4,
      name: "Phạm Minh Đức",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 4,
      comment: "Bếp điện hoạt động ổn định, thiết kế đẹp, nhưng cần hướng dẫn sử dụng chi tiết hơn.",
      date: "04/09/2025",
    },
    {
      id: 5,
      name: "Hoàng Thị Mai",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 5,
      comment: "Chảo và nồi rất bền, chống dính tốt, nấu ăn tiện lợi. Sẽ tiếp tục ủng hộ!",
      date: "05/09/2025",
    },
    {
      id: 6,
      name: "Đặng Văn Hùng",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 4,
      comment: "Dao và thớt sắc bén, an toàn, nhưng cần thêm mẫu mã đa dạng hơn.",
      date: "06/09/2025",
    },
  ]

  // Determine items per view based on screen size
  const isXs = useMediaQuery("(max-width:600px)")
  const isSm = useMediaQuery("(min-width:600px) and (max-width:900px)")
  const isMd = useMediaQuery("(min-width:900px) and (max-width:1200px)")
  const itemsPerView = isXs ? 1 : isSm ? 2 : isMd ? 2 : 3
  const maxIndex = Math.max(0, reviews.length - itemsPerView)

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
              Phản Hồi Của Khách Hàng
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
                mt: 1,
                fontSize: { xs: "0.8rem", md: "0.875rem" },
              }}
            >
              Xem những đánh giá chân thực từ khách hàng về sản phẩm của chúng tôi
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

            {/* Reviews Slider */}
            <Box sx={{ overflow: "hidden" }}>
              <Box
                sx={{
                  display: "flex",
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                  transition: "transform 0.3s ease-in-out",
                  gap: { xs: 1, sm: 2 },
                }}
              >
                {reviews.map((review) => (
                  <Box
                    key={review.id}
                    sx={{
                      minWidth: `calc(${100 / itemsPerView}% - ${(itemsPerView - 1) * 8 / itemsPerView}px)`,
                      flexShrink: 0,
                    }}
                  >
                    <Card
                      sx={{
                        height: "100%",
                        transition: "all 0.3s ease",
                        border: "2px solid transparent",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 12px 24px rgba(225, 29, 72, 0.15)",
                          border: "2px solid primary.main",
                        },
                      }}
                    >
                      <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                          <Avatar
                            src={review.avatar}
                            sx={{ width: { xs: 36, md: 48 }, height: { xs: 36, md: 48 }, mr: { xs: 1.5, md: 2 } }}
                          />
                          <Box>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: "bold",
                                fontSize: { xs: "0.9rem", md: "1rem" },
                              }}
                            >
                              {review.name}
                            </Typography>
                            <Typography
                              variant="caption"
                              sx={{
                                color: "text.secondary",
                                fontSize: { xs: "0.7rem", md: "0.8rem" },
                              }}
                            >
                              {review.date}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ mb: 2 }}>
                          <Rating
                            value={review.rating}
                            precision={0.5}
                            readOnly
                            size={isXs ? "small" : "medium"}
                            sx={{ color: "primary.main" }}
                          />
                        </Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "text.secondary",
                            lineHeight: 1.6,
                            textAlign: "center",
                            fontSize: { xs: "0.8rem", md: "0.875rem" },
                          }}
                        >
                          {review.comment}
                        </Typography>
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

export default UserReviewsSection