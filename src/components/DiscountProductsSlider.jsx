"use client"

import { useState, useEffect } from "react"
import { Box, Typography, Card, CardContent, IconButton, Chip, Rating, createTheme, ThemeProvider, useMediaQuery } from "@mui/material"
import { ChevronLeft, ChevronRight, ShoppingCart, LocalOffer, AccessTime } from "@mui/icons-material"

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

const DiscountProductsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30,
  })

  const discountProducts = [
    {
      id: 1,
      name: "Bếp Gas Malloca B268-2GV",
      image: "https://giadungducsaigon.vn/wp-content/uploads/2020/05/bep-tu-don-wmf-kult-x-mono-01.jpg",
      originalPrice: 1890000,
      salePrice: 1290000,
      rating: 4.5,
      reviews: 89,
      stock: 15,
      discount: 32,
      flashSale: true,
    },
    {
      id: 2,
      name: "Bếp Từ Bluestone ICB-6655",
      image: "https://giadungducsaigon.vn/wp-content/uploads/2020/05/bep-tu-don-wmf-kult-x-mono-01.jpg",
      originalPrice: 2590000,
      salePrice: 1790000,
      rating: 4.4,
      reviews: 67,
      stock: 8,
      discount: 31,
      flashSale: true,
    },
    {
      id: 3,
      name: "Bếp Gas Electrolux ETG726GKR",
      image: "https://giadungducsaigon.vn/wp-content/uploads/2020/05/bep-tu-don-wmf-kult-x-mono-01.jpg",
      originalPrice: 3290000,
      salePrice: 2490000,
      rating: 4.6,
      reviews: 124,
      stock: 22,
      discount: 24,
      flashSale: false,
    },
    {
      id: 4,
      name: "Bếp Từ Kangaroo KG499I",
      image: "https://giadungducsaigon.vn/wp-content/uploads/2020/05/bep-tu-don-wmf-kult-x-mono-01.jpg",
      originalPrice: 1790000,
      salePrice: 1290000,
      rating: 4.3,
      reviews: 156,
      stock: 5,
      discount: 28,
      flashSale: true,
    },
    {
      id: 5,
      name: "Bếp Gas Rinnai RV-150G",
      image: "https://giadungducsaigon.vn/wp-content/uploads/2020/05/bep-tu-don-wmf-kult-x-mono-01.jpg",
      originalPrice: 2190000,
      salePrice: 1690000,
      rating: 4.7,
      reviews: 98,
      stock: 12,
      discount: 23,
      flashSale: false,
    },
    {
      id: 6,
      name: "Bếp Từ Sunhouse SHD6800",
      image: "https://giadungducsaigon.vn/wp-content/uploads/2020/05/bep-tu-don-wmf-kult-x-mono-01.jpg",
      originalPrice: 1590000,
      salePrice: 1190000,
      rating: 4.2,
      reviews: 203,
      stock: 18,
      discount: 25,
      flashSale: false,
    },
  ]

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Determine items per view based on screen size
  const isXs = useMediaQuery("(max-width:600px)")
  const isSm = useMediaQuery("(min-width:600px) and (max-width:900px)")
  const isMd = useMediaQuery("(min-width:900px) and (max-width:1200px)")
  const itemsPerView = isXs ? 1 : isSm ? 2 : isMd ? 3 : 4
  const maxIndex = Math.max(0, discountProducts.length - itemsPerView)

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "#fef2f8", py: { xs: 2, md: 4 } }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto", px: { xs: 1, sm: 2 } }}>
          {/* Section Header with Countdown */}
          <Box sx={{ textAlign: "center", mb: { xs: 2, md: 4 } }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mb: 2 }}>
              <LocalOffer sx={{ color: "#e11d48", fontSize: { xs: "1.5rem", md: "2rem" } }} />
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: "1.25rem", sm: "1.5rem", md: "2rem" },
                  position: "relative",
                }}
              >
                Flash Sale - Giảm Giá Sốc
              </Typography>
              <LocalOffer sx={{ color: "#e11d48", fontSize: { xs: "1.5rem", md: "2rem" } }} />
            </Box>

            {/* Countdown Timer */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                mb: 2,
              }}
            >
              <AccessTime sx={{ color: "#e11d48", fontSize: { xs: "1rem", md: "1.25rem" } }} />
              <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: "500", fontSize: { xs: "0.8rem", md: "0.875rem" } }}>
                Kết thúc trong:
              </Typography>
              <Box sx={{ display: "flex", gap: 0.5 }}>
                {[
                  { label: "Giờ", value: timeLeft.hours },
                  { label: "Phút", value: timeLeft.minutes },
                  { label: "Giây", value: timeLeft.seconds },
                ].map((item, index) => (
                  <Box key={item.label} sx={{ display: "flex", alignItems: "center" }}>
                    <Box
                      sx={{
                        bgcolor: "#e11d48",
                        color: "white",
                        px: { xs: 1, md: 1.5 },
                        py: 0.5,
                        borderRadius: 1,
                        minWidth: { xs: "32px", md: "40px" },
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: { xs: "0.9rem", md: "1.1rem" },
                      }}
                    >
                      {item.value.toString().padStart(2, "0")}
                    </Box>
                    <Typography variant="caption" sx={{ ml: 0.5, color: "text.secondary", fontSize: { xs: "0.7rem", md: "0.8rem" } }}>
                      {item.label}
                    </Typography>
                    {index < 2 && (
                      <Typography variant="h6" sx={{ mx: 0.5, color: "#e11d48", fontWeight: "bold", fontSize: { xs: "0.9rem", md: "1rem" } }}>
                        :
                      </Typography>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>

            <Typography variant="body2" sx={{ color: "text.secondary", fontSize: { xs: "0.8rem", md: "0.875rem" } }}>
              Cơ hội vàng sở hữu sản phẩm chất lượng với giá ưu đãi nhất
            </Typography>
          </Box>

          {/* Slider */}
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
                bgcolor: "#e11d48",
                color: "white",
                width: { xs: 32, sm: 36, md: 40 },
                height: { xs: 32, sm: 36, md: 40 },
                "&:hover": { bgcolor: "#be123c" },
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
                bgcolor: "#e11d48",
                color: "white",
                width: { xs: 32, sm: 36, md: 40 },
                height: { xs: 32, sm: 36, md: 40 },
                "&:hover": { bgcolor: "#be123c" },
                "&:disabled": { bgcolor: "background.paper", color: "text.secondary" },
              }}
            >
              <ChevronRight fontSize={isXs ? "small" : "medium"} />
            </IconButton>

            {/* Products Slider */}
            <Box sx={{ overflow: "hidden" }}>
              <Box
                sx={{
                  display: "flex",
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                  transition: "transform 0.3s ease-in-out",
                  gap: { xs: 1, sm: 2 },
                }}
              >
                {discountProducts.map((product) => (
                  <Box
                    key={product.id}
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
                        border: "2px solid #fdf2f8",
                        position: "relative",
                        overflow: "visible",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 12px 24px rgba(225, 29, 72, 0.25)",
                          border: "2px solid #e11d48",
                        },
                      }}
                    >
                      {/* Flash Sale Ribbon */}
                      {product.flashSale && (
                        <Box
                          sx={{
                            position: "absolute",
                            top: -2,
                            left: -2,
                            bgcolor: "#f59e0b",
                            color: "white",
                            px: { xs: 1.5, md: 2 },
                            py: 0.5,
                            fontSize: { xs: "0.6rem", md: "0.75rem" },
                            fontWeight: "bold",
                            transform: "rotate(-45deg)",
                            transformOrigin: "center",
                            zIndex: 3,
                            minWidth: { xs: "60px", md: "80px" },
                            textAlign: "center",
                          }}
                        >
                          FLASH SALE
                        </Box>
                      )}

                      <Box sx={{ position: "relative" }}>
                        {/* Product Image */}
                        <Box
                          sx={{
                            height: { xs: 150, sm: 180, md: 200 },
                            backgroundImage: `url(${product.image})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            position: "relative",
                          }}
                        >
                          {/* Discount Badge */}
                          <Chip
                            label={`-${product.discount}%`}
                            sx={{
                              position: "absolute",
                              top: 8,
                              right: 8,
                              bgcolor: "#e11d48",
                              color: "white",
                              fontSize: { xs: "0.7rem", md: "0.9rem" },
                              height: { xs: 20, md: 28 },
                              fontWeight: "bold",
                            }}
                          />

                          {/* Stock Warning */}
                          {product.stock <= 10 && (
                            <Box
                              sx={{
                                position: "absolute",
                                bottom: 8,
                                left: 8,
                                bgcolor: "rgba(225, 29, 72, 0.9)",
                                color: "white",
                                px: 1,
                                py: 0.5,
                                borderRadius: 1,
                                fontSize: { xs: "0.6rem", md: "0.75rem" },
                                fontWeight: "bold",
                              }}
                            >
                              Chỉ còn {product.stock} sản phẩm
                            </Box>
                          )}
                        </Box>
                      </Box>

                      <CardContent sx={{ p: { xs: 1.5, md: 2 } }}>
                        {/* Product Name */}
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: "600",
                            mb: 1,
                            fontSize: { xs: "0.85rem", sm: "0.9rem", md: "1rem" },
                            lineHeight: 1.3,
                            height: { xs: "2.4rem", md: "2.6rem" },
                            overflow: "hidden",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                          }}
                        >
                          {product.name}
                        </Typography>

                        {/* Rating */}
                        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                          <Rating value={product.rating} precision={0.1} size={isXs ? "small" : "medium"} readOnly />
                          <Typography variant="caption" sx={{ ml: 0.5, color: "text.secondary", fontSize: { xs: "0.7rem", md: "0.8rem" } }}>
                            ({product.reviews})
                          </Typography>
                        </Box>

                        {/* Price */}
                        <Box sx={{ mb: 1 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              color: "#e11d48",
                              fontWeight: "bold",
                              fontSize: { xs: "0.9rem", sm: "1rem", md: "1.2rem" },
                            }}
                          >
                            {formatPrice(product.salePrice)}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "text.secondary",
                              textDecoration: "line-through",
                              fontSize: { xs: "0.75rem", md: "0.9rem" },
                            }}
                          >
                            {formatPrice(product.originalPrice)}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#16a34a",
                              fontWeight: "600",
                              fontSize: { xs: "0.7rem", md: "0.85rem" },
                            }}
                          >
                            Tiết kiệm: {formatPrice(product.originalPrice - product.salePrice)}
                          </Typography>
                        </Box>

                        {/* Add to Cart Button */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "#e11d48",
                            color: "white",
                            py: 1,
                            borderRadius: 1,
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            "&:hover": {
                              bgcolor: "#be123c",
                              transform: "scale(1.02)",
                            },
                          }}
                        >
                          <ShoppingCart sx={{ mr: 1, fontSize: { xs: "0.9rem", md: "1rem" } }} />
                          <Typography variant="body2" sx={{ fontWeight: "600", fontSize: { xs: "0.8rem", md: "0.9rem" } }}>
                            Mua ngay
                          </Typography>
                        </Box>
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

export default DiscountProductsSlider