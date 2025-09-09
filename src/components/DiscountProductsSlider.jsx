"use client"

import { useState, useEffect } from "react"
import { Box, Typography, Card, CardContent, IconButton, Chip, Rating, createTheme, ThemeProvider } from "@mui/material"
import { ChevronLeft, ChevronRight, ShoppingCart, LocalOffer, AccessTime } from "@mui/icons-material"

// Import the kitchenTheme for consistency with HeaderClient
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

  const itemsPerView = 4
  const maxIndex = Math.max(0, discountProducts.length - itemsPerView)

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  // Removed TypeScript annotation to fix Babel parsing error
  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price)
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "#fef2f8", py: 4 }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto", px: 2 }}>
          {/* Section Header with Countdown */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, mb: 2 }}>
              <LocalOffer sx={{ color: "#e11d48", fontSize: "2rem" }} />
              <Typography
                variant="h6" // Use theme's h6 for gradient text
                sx={{
                  fontSize: { xs: "1.5rem", md: "2rem" },
                  position: "relative",
                }}
              >
                Flash Sale - Giảm Giá Sốc
              </Typography>
              <LocalOffer sx={{ color: "#e11d48", fontSize: "2rem" }} />
            </Box>

            {/* Countdown Timer */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                mb: 2,
              }}
            >
              <AccessTime sx={{ color: "#e11d48" }} />
              <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: "500" }}>
                Kết thúc trong:
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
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
                        px: 1.5,
                        py: 0.5,
                        borderRadius: 1,
                        minWidth: "40px",
                        textAlign: "center",
                        fontWeight: "bold",
                        fontSize: "1.1rem",
                      }}
                    >
                      {item.value.toString().padStart(2, "0")}
                    </Box>
                    <Typography variant="caption" sx={{ ml: 0.5, color: "text.secondary" }}>
                      {item.label}
                    </Typography>
                    {index < 2 && (
                      <Typography variant="h6" sx={{ mx: 0.5, color: "#e11d48", fontWeight: "bold" }}>
                        :
                      </Typography>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>

            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              Cơ hội vàng sở hữu sản phẩm chất lượng với giá ưu đãi nhất
            </Typography>
          </Box>

          {/* Desktop Slider */}
          <Box sx={{ display: { xs: "none", md: "block" }, position: "relative" }}>
            {/* Navigation Buttons */}
            <IconButton
              onClick={prevSlide}
              disabled={currentIndex === 0}
              sx={{
                position: "absolute",
                left: -20,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
                bgcolor: "#e11d48",
                color: "white",
                width: 40,
                height: 40,
                "&:hover": { bgcolor: "#be123c" },
                "&:disabled": { bgcolor: "background.paper", color: "text.secondary" },
              }}
            >
              <ChevronLeft />
            </IconButton>

            <IconButton
              onClick={nextSlide}
              disabled={currentIndex === maxIndex}
              sx={{
                position: "absolute",
                right: -20,
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 2,
                bgcolor: "#e11d48",
                color: "white",
                width: 40,
                height: 40,
                "&:hover": { bgcolor: "#be123c" },
                "&:disabled": { bgcolor: "background.paper", color: "text.secondary" },
              }}
            >
              <ChevronRight />
            </IconButton>

            {/* Products Grid */}
            <Box sx={{ overflow: "hidden" }}>
              <Box
                sx={{
                  display: "flex",
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                  transition: "transform 0.3s ease-in-out",
                  gap: 2,
                }}
              >
                {discountProducts.map((product) => (
                  <Box
                    key={product.id}
                    sx={{
                      minWidth: `calc(${100 / itemsPerView}% - 12px)`,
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
                            px: 2,
                            py: 0.5,
                            fontSize: "0.75rem",
                            fontWeight: "bold",
                            transform: "rotate(-45deg)",
                            transformOrigin: "center",
                            zIndex: 3,
                            minWidth: "80px",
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
                            height: 200,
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
                              fontSize: "0.9rem",
                              height: 28,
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
                                fontSize: "0.75rem",
                                fontWeight: "bold",
                              }}
                            >
                              Chỉ còn {product.stock} sản phẩm
                            </Box>
                          )}
                        </Box>
                      </Box>

                      <CardContent sx={{ p: 2 }}>
                        {/* Product Name */}
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: "600",
                            mb: 1,
                            fontSize: "1rem",
                            lineHeight: 1.3,
                            height: "2.6rem",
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
                          <Rating value={product.rating} precision={0.1} size="small" readOnly />
                          <Typography variant="body2" sx={{ ml: 1, color: "text.secondary" }}>
                            ({product.reviews})
                          </Typography>
                        </Box>

                        {/* Price */}
                        <Box sx={{ mb: 2 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              color: "#e11d48",
                              fontWeight: "bold",
                              fontSize: "1.2rem",
                            }}
                          >
                            {formatPrice(product.salePrice)}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "text.secondary",
                              textDecoration: "line-through",
                              fontSize: "0.9rem",
                            }}
                          >
                            {formatPrice(product.originalPrice)}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "#16a34a",
                              fontWeight: "600",
                              fontSize: "0.85rem",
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
                          <ShoppingCart sx={{ mr: 1, fontSize: "1rem" }} />
                          <Typography variant="body2" sx={{ fontWeight: "600" }}>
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

          {/* Mobile Grid */}
          <Box sx={{ display: { xs: "grid", md: "none" }, gridTemplateColumns: "repeat(2, 1fr)", gap: 2 }}>
            {discountProducts.slice(0, 4).map((product) => (
              <Card
                key={product.id}
                sx={{
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  border: "2px solid #fdf2f8",
                  position: "relative",
                  "&:hover": {
                    transform: "scale(1.02)",
                    boxShadow: "0 8px 16px rgba(225, 29, 72, 0.25)",
                  },
                }}
              >
                {product.flashSale && (
                  <Chip
                    label="FLASH"
                    sx={{
                      position: "absolute",
                      top: 4,
                      left: 4,
                      bgcolor: "#f59e0b",
                      color: "white",
                      fontSize: "0.6rem",
                      height: 18,
                      zIndex: 2,
                    }}
                  />
                )}

                <Box sx={{ position: "relative" }}>
                  <Box
                    sx={{
                      height: 150,
                      backgroundImage: `url(${product.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <Chip
                      label={`-${product.discount}%`}
                      sx={{
                        position: "absolute",
                        top: 4,
                        right: 4,
                        bgcolor: "#e11d48",
                        color: "white",
                        fontSize: "0.7rem",
                        height: 20,
                        fontWeight: "bold",
                      }}
                    />
                  </Box>
                </Box>

                <CardContent sx={{ p: 1.5 }}>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: "600",
                      mb: 0.5,
                      fontSize: "0.85rem",
                      lineHeight: 1.2,
                      height: "2.4rem",
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {product.name}
                  </Typography>

                  <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                    <Rating value={product.rating} precision={0.1} size="small" readOnly />
                    <Typography variant="caption" sx={{ ml: 0.5, color: "text.secondary" }}>
                      ({product.reviews})
                    </Typography>
                  </Box>

                  <Typography
                    variant="subtitle1"
                    sx={{
                      color: "#e11d48",
                      fontWeight: "bold",
                      fontSize: "0.9rem",
                    }}
                  >
                    {formatPrice(product.salePrice)}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.secondary",
                      textDecoration: "line-through",
                      fontSize: "0.75rem",
                    }}
                  >
                    {formatPrice(product.originalPrice)}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default DiscountProductsSlider