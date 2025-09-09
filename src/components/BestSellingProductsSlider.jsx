"use client"

import { useState } from "react"
import { Box, Typography, Card, CardContent, IconButton, Chip, Rating, createTheme, ThemeProvider } from "@mui/material"
import { ChevronLeft, ChevronRight, ShoppingCart, Favorite, Visibility } from "@mui/icons-material"

// Import the kitchenTheme for consistency with other components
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

const BestSellingProductsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const products = [
    {
      id: 1,
      name: "Bếp Gas Rinnai RV-365GM",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 2890000,
      salePrice: 2490000,
      rating: 4.8,
      reviews: 156,
      sold: 1250,
      badge: "Bán chạy #1",
    },
    {
      id: 2,
      name: "Bếp Từ Electrolux EHI7280BA",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 4590000,
      salePrice: 3990000,
      rating: 4.7,
      reviews: 89,
      sold: 890,
      badge: "Cao cấp",
    },
    {
      id: 3,
      name: "Bếp Gas Sunhouse SHB3368",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 1590000,
      salePrice: 1290000,
      rating: 4.6,
      reviews: 234,
      sold: 2100,
      badge: "Giá tốt",
    },
    {
      id: 4,
      name: "Bếp Từ Bosch PID775DC1E",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 8990000,
      salePrice: 7490000,
      rating: 4.9,
      reviews: 67,
      sold: 345,
      badge: "Premium",
    },
    {
      id: 5,
      name: "Bếp Gas Kangaroo KG506",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 2190000,
      salePrice: 1890000,
      rating: 4.5,
      reviews: 178,
      sold: 1560,
      badge: "Ưa chuộng",
    },
    {
      id: 6,
      name: "Bếp Từ Panasonic KY-A22JLPE",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 3290000,
      salePrice: 2790000,
      rating: 4.6,
      reviews: 123,
      sold: 780,
      badge: "Mới nhất",
    },
  ]

  const itemsPerView = 4
  const maxIndex = Math.max(0, products.length - itemsPerView)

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

  const calculateDiscount = (original, sale) => {
    return Math.round(((original - sale) / original) * 100)
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.default", py: 4 }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto", px: 2 }}>
          {/* Section Header */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography
              variant="h6" // Use theme's h6 for gradient text
              sx={{
                fontSize: { xs: "1.5rem", md: "2rem" },
                mb: 1,
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: "-8px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "60px",
                  height: "3px",
                  bgcolor: "primary.main",
                },
              }}
            >
              Sản Phẩm Bán Chạy
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 2 }}>
              Những sản phẩm được khách hàng tin dùng và lựa chọn nhiều nhất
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
                bgcolor: "primary.main",
                color: "white",
                width: 40,
                height: 40,
                "&:hover": { bgcolor: "primary.dark" },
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
                bgcolor: "primary.main",
                color: "white",
                width: 40,
                height: 40,
                "&:hover": { bgcolor: "primary.dark" },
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
                {products.map((product) => (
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
                        border: "1px solid primary.light",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 12px 24px rgba(225, 29, 72, 0.15)",
                          border: "1px solid primary.main",
                        },
                      }}
                    >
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
                          {/* Badge */}
                          <Chip
                            label={product.badge}
                            sx={{
                              position: "absolute",
                              top: 8,
                              left: 8,
                              bgcolor: "primary.main",
                              color: "white",
                              fontSize: "0.75rem",
                              height: 24,
                            }}
                          />

                          {/* Discount Badge */}
                          {product.originalPrice > product.salePrice && (
                            <Chip
                              label={`-${calculateDiscount(product.originalPrice, product.salePrice)}%`}
                              sx={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                                bgcolor: "secondary.main",
                                color: "white",
                                fontSize: "0.75rem",
                                height: 24,
                                fontWeight: "bold",
                              }}
                            />
                          )}

                          {/* Action Buttons */}
                          <Box
                            sx={{
                              position: "absolute",
                              top: "50%",
                              left: "50%",
                              transform: "translate(-50%, -50%)",
                              display: "flex",
                              gap: 1,
                              opacity: 0,
                              transition: "opacity 0.3s ease",
                              ".MuiCard-root:hover &": { opacity: 1 },
                            }}
                          >
                            <IconButton
                              sx={{
                                bgcolor: "rgba(255,255,255,0.9)",
                                color: "primary.main",
                                "&:hover": { bgcolor: "primary.main", color: "white" },
                              }}
                            >
                              <Visibility />
                            </IconButton>
                            <IconButton
                              sx={{
                                bgcolor: "rgba(255,255,255,0.9)",
                                color: "primary.main",
                                "&:hover": { bgcolor: "primary.main", color: "white" },
                              }}
                            >
                              <Favorite />
                            </IconButton>
                          </Box>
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
                              color: "primary.main",
                              fontWeight: "bold",
                              fontSize: "1.1rem",
                            }}
                          >
                            {formatPrice(product.salePrice)}
                          </Typography>
                          {product.originalPrice > product.salePrice && (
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
                          )}
                        </Box>

                        {/* Sold Count */}
                        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                          Đã bán: {product.sold.toLocaleString()}
                        </Typography>

                        {/* Add to Cart Button */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            bgcolor: "primary.main",
                            color: "white",
                            py: 1,
                            borderRadius: 1,
                            cursor: "pointer",
                            transition: "all 0.3s ease",
                            "&:hover": {
                              bgcolor: "primary.dark",
                              transform: "scale(1.02)",
                            },
                          }}
                        >
                          <ShoppingCart sx={{ mr: 1, fontSize: "1rem" }} />
                          <Typography variant="body2" sx={{ fontWeight: "600" }}>
                            Thêm vào giỏ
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
            {products.slice(0, 4).map((product) => (
              <Card
                key={product.id}
                sx={{
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                    boxShadow: "0 8px 16px rgba(225, 29, 72, 0.15)",
                  },
                }}
              >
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
                      label={product.badge}
                      sx={{
                        position: "absolute",
                        top: 4,
                        left: 4,
                        bgcolor: "primary.main",
                        color: "white",
                        fontSize: "0.7rem",
                        height: 20,
                      }}
                    />
                    {product.originalPrice > product.salePrice && (
                      <Chip
                        label={`-${calculateDiscount(product.originalPrice, product.salePrice)}%`}
                        sx={{
                          position: "absolute",
                          top: 4,
                          right: 4,
                          bgcolor: "secondary.main",
                          color: "white",
                          fontSize: "0.7rem",
                          height: 20,
                        }}
                      />
                    )}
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
                      color: "primary.main",
                      fontWeight: "bold",
                      fontSize: "0.9rem",
                    }}
                  >
                    {formatPrice(product.salePrice)}
                  </Typography>
                  {product.originalPrice > product.salePrice && (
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
                  )}
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default BestSellingProductsSlider