import React, { useState } from "react"
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Rating,
  IconButton,
  Card,
  CardMedia,
  Divider,
  createTheme,
  ThemeProvider,
  useMediaQuery,
  Breadcrumbs,
  Link,
  Fade,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material"
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  ArrowBack,
  Home,
  ExpandMore,
  LocalShipping,
  AssignmentReturn,
  Security,
  SupportAgent,
} from "@mui/icons-material"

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
    h4: {
      fontWeight: 700,
      fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2rem" },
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
      fontWeight: 600,
      fontSize: { xs: "1.25rem", sm: "1.5rem", md: "1.75rem" },
      color: "text.primary",
    },
    h6: {
      fontWeight: 600,
      fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" },
      color: "text.primary",
    },
    body1: {
      fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
      lineHeight: 1.7,
      color: "text.primary",
    },
    body2: {
      fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9rem" },
      fontWeight: 500,
      color: "text.secondary",
    },
    caption: {
      fontSize: { xs: "0.75rem", sm: "0.8rem", md: "0.85rem" },
      color: "text.secondary",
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
            boxShadow: "0 4px 12px rgba(225, 29, 72, 0.15)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          border: "1px solid #fdf2f8",
          overflow: "hidden",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 12px 32px rgba(225, 29, 72, 0.15)",
            border: "1px solid #e11d48",
          },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          boxShadow: "none",
          border: "1px solid #f3f4f6",
          "&:before": {
            display: "none",
          },
          "&.Mui-expanded": {
            margin: 0,
            marginBottom: "8px",
          },
        },
      },
    },
  },
})

const ProductDetail = () => {
  const [isFavorite, setIsFavorite] = useState(false)
  const [tabValue, setTabValue] = useState(0)
  const isMobile = useMediaQuery("(max-width:600px)")

  // Mock product data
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
      category: "Bếp Gas",
      brand: "Rinnai",
      dateAdded: "2025-09-01",
      description:
        "Bếp Gas Rinnai RV-365GM là sản phẩm cao cấp với thiết kế hiện đại, tích hợp hệ thống đánh lửa IC tự động và đầu đốt tiết kiệm gas. Bề mặt bếp làm từ kính cường lực chịu nhiệt, dễ dàng vệ sinh. Sản phẩm phù hợp cho mọi gia đình, đảm bảo an toàn và hiệu suất cao khi sử dụng.",
      stock: "Còn hàng",
      specifications: {
        "Loại bếp": "Bếp gas đôi",
        "Công suất": "3.5kW x 2",
        "Chất liệu": "Kính cường lực",
        "Kích thước": "600 x 450 x 150 mm",
        "Trọng lượng": "8.5 kg",
        "Bảo hành": "24 tháng",
        "Xuất xứ": "Nhật Bản",
      },
      features: [
        "Hệ thống đánh lửa IC tự động",
        "Đầu đốt tiết kiệm gas",
        "Kính cường lực chịu nhiệt",
        "Thiết kế hiện đại, dễ vệ sinh",
        "An toàn với trẻ em",
      ],
      warranty: "Bảo hành chính hãng 24 tháng",
      shipping: "Miễn phí vận chuyển trong nội thành",
      returnPolicy: "Đổi trả trong 30 ngày nếu có lỗi từ nhà sản xuất",
    },
  ]

  const product = products.find((p) => p.id === 1)

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price)
  }

  const calculateDiscount = (original, sale) => {
    return Math.round(((original - sale) / original) * 100)
  }

  const handleAddToCart = () => {
    console.log(`Added ${product.name} to cart`)
  }

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  const handleBack = () => {
    console.log("Navigating back to ShopPage")
  }

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue)
  }

  if (!product) {
    return (
      <ThemeProvider theme={kitchenTheme}>
        <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: { xs: 2, md: 4 } }}>
          <Container maxWidth="xl">
            <Typography variant="h6" sx={{ color: "text.secondary", textAlign: "center", py: 8 }}>
              Sản phẩm không tìm thấy
            </Typography>
          </Container>
        </Box>
      </ThemeProvider>
    )
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ 
        bgcolor: "background.default", 
        minHeight: "100vh", 
        py: { xs: 2, md: 4 },
        background: "linear-gradient(to bottom, #fdf2f8 0%, #ffffff 30%)"
      }}>
        <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3 } }}>
          {/* Breadcrumb Navigation */}
          <Breadcrumbs 
            aria-label="breadcrumb" 
            sx={{ 
              mb: { xs: 3, md: 4 },
              fontSize: { xs: '0.75rem', sm: '0.875rem' }
            }}
          >
            <Link
              underline="hover"
              color="inherit"
              href="/"
              sx={{ 
                display: 'flex', 
                alignItems: 'center',
                fontSize: 'inherit'
              }}
            >
              <Home sx={{ mr: 0.5, fontSize: 'inherit' }} />
              Trang chủ
            </Link>
            <Link
              underline="hover"
              color="inherit"
              href="/shop"
              sx={{ fontSize: 'inherit' }}
            >
              Cửa hàng
            </Link>
            <Link
              underline="hover"
              color="inherit"
              href="/shop?category=gas-stoves"
              sx={{ fontSize: 'inherit' }}
            >
              {product.category}
            </Link>
            <Typography color="text.primary" sx={{ fontSize: 'inherit' }}>
              {product.name.length > 30 ? `${product.name.substring(0, 30)}...` : product.name}
            </Typography>
          </Breadcrumbs>

          {/* Header */}
          <Box sx={{ display: "flex", alignItems: "center", mb: { xs: 2, md: 4 } }}>
            <IconButton
              onClick={handleBack}
              sx={{
                mr: 2,
                bgcolor: "primary.light",
                color: "primary.main",
                "&:hover": { bgcolor: "primary.main", color: "white" },
              }}
              aria-label="Go back to shop"
            >
              <ArrowBack />
            </IconButton>
            <Typography
              variant="h4"
              sx={{
                flexGrow: 1,
                textAlign: { xs: "center", sm: "left" },
                position: "relative",
                display: "inline-block",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: "-8px",
                  left: { xs: "50%", sm: "0" },
                  transform: { xs: "translateX(-50%)", sm: "none" },
                  width: { xs: "60px", md: "80px" },
                  height: "4px",
                  bgcolor: "primary.main",
                  borderRadius: "2px",
                },
              }}
            >
              Chi Tiết Sản Phẩm
            </Typography>
          </Box>

          {/* Main Content */}
          <Fade in={true} timeout={800}>
            <Card sx={{ p: { xs: 2, sm: 3, md: 4 }, mb: 4 }}>
              <Grid container spacing={{ xs: 2, md: 4 }}>
                {/* Product Image */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <Box sx={{ position: "relative", width: "100%", height: { xs: 300, sm: 400, md: 500 } }}>
                    <CardMedia
                      component="img"
                      image={product.image}
                      alt={product.name}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        borderRadius: "12px",
                      }}
                    />
                    <Box sx={{ position: "absolute", top: 16, left: 16, display: "flex", flexDirection: "column", gap: 1 }}>
                      <Chip
                        label={product.badge}
                        size="small"
                        sx={{
                          bgcolor: "primary.main",
                          color: "white",
                          fontSize: { xs: "0.7rem", sm: "0.75rem" },
                          fontWeight: 600,
                          height: "26px",
                        }}
                      />
                      {product.originalPrice > product.salePrice && (
                        <Chip
                          label={`-${calculateDiscount(product.originalPrice, product.salePrice)}%`}
                          size="small"
                          sx={{
                            bgcolor: "secondary.main",
                            color: "white",
                            fontSize: { xs: "0.7rem", sm: "0.75rem" },
                            fontWeight: 600,
                            height: "26px",
                          }}
                        />
                      )}
                    </Box>
                  </Box>
                </Grid>

                {/* Product Details */}
                <Grid size={{ xs: 12, md: 6 }}>
                  <Box sx={{ p: { xs: 1, sm: 2 } }}>
                    <Typography variant="h5" sx={{ mb: 1, fontWeight: 700 }}>
                      {product.name}
                    </Typography>
                    
                    <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                      <Rating value={product.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="body2" sx={{ ml: 1, color: "text.secondary" }}>
                        ({product.reviews} đánh giá)
                      </Typography>
                      <Divider orientation="vertical" flexItem sx={{ mx: 2 }} />
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        Đã bán: {product.sold.toLocaleString()}
                      </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 2, p: 2, bgcolor: "primary.light", borderRadius: "12px" }}>
                      <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
                        <Typography
                          variant="h5"
                          sx={{
                            color: "primary.main",
                            fontWeight: "bold",
                            mr: 2,
                          }}
                        >
                          {formatPrice(product.salePrice)}
                        </Typography>
                        {product.originalPrice > product.salePrice && (
                          <Typography
                            variant="body1"
                            sx={{
                              color: "text.secondary",
                              textDecoration: "line-through",
                            }}
                          >
                            {formatPrice(product.originalPrice)}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                    
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        Tình trạng: <Chip label={product.stock} size="small" sx={{ bgcolor: "primary.light", color: "primary.main", fontWeight: 600 }} />
                      </Typography>
                      <Typography variant="body2" sx={{ mb: 1 }}>
                        Danh mục: <Chip label={product.category} size="small" variant="outlined" sx={{ ml: 1 }} />
                      </Typography>
                      <Typography variant="body2">
                        Thương hiệu: <Chip label={product.brand} size="small" variant="outlined" sx={{ ml: 1 }} />
                      </Typography>
                    </Box>
                    
                    <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
                      {product.description}
                    </Typography>
                    
                    {/* Features List */}
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                        Tính năng nổi bật:
                      </Typography>
                      <Box component="ul" sx={{ pl: 2, m: 0 }}>
                        {product.features.map((feature, index) => (
                          <li key={index}>
                            <Typography variant="body2">{feature}</Typography>
                          </li>
                        ))}
                      </Box>
                    </Box>
                    
                    <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
                      <Button
                        variant="contained"
                        startIcon={<ShoppingCart />}
                        sx={{
                          bgcolor: "primary.main",
                          "&:hover": { bgcolor: "primary.dark" },
                          flexGrow: 1,
                          py: 1.5,
                          fontSize: { xs: "0.9rem", md: "1rem" },
                        }}
                        onClick={handleAddToCart}
                        aria-label={`Add ${product.name} to cart`}
                      >
                        Thêm vào giỏ hàng
                      </Button>
                      <IconButton
                        sx={{
                          bgcolor: isFavorite ? "primary.light" : "white",
                          color: isFavorite ? "primary.main" : "text.secondary",
                          border: "1px solid",
                          borderColor: isFavorite ? "primary.main" : "divider",
                          "&:hover": { 
                            bgcolor: isFavorite ? "primary.main" : "primary.light", 
                            color: isFavorite ? "white" : "primary.main" 
                          },
                          width: { xs: "100%", sm: "auto" },
                          height: { xs: "48px", sm: "auto" },
                        }}
                        onClick={handleToggleFavorite}
                        aria-label={isFavorite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
                      >
                        {isFavorite ? <Favorite /> : <FavoriteBorder />}
                      </IconButton>
                    </Box>
                    
                    {/* Service Highlights */}
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 3 }}>
                      <Box sx={{ display: "flex", alignItems: "center", flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)" } }}>
                        <LocalShipping sx={{ color: "primary.main", mr: 1, fontSize: "1.2rem" }} />
                        <Typography variant="caption">{product.shipping}</Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)" } }}>
                        <AssignmentReturn sx={{ color: "primary.main", mr: 1, fontSize: "1.2rem" }} />
                        <Typography variant="caption">{product.returnPolicy}</Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)" } }}>
                        <Security sx={{ color: "primary.main", mr: 1, fontSize: "1.2rem" }} />
                        <Typography variant="caption">{product.warranty}</Typography>
                      </Box>
                      <Box sx={{ display: "flex", alignItems: "center", flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)" } }}>
                        <SupportAgent sx={{ color: "primary.main", mr: 1, fontSize: "1.2rem" }} />
                        <Typography variant="caption">Hỗ trợ 24/7</Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>

                {/* Product Details Tabs */}
                <Grid size={12}>
                  <Divider sx={{ my: 2 }} />
                  <Tabs
                    value={tabValue}
                    onChange={handleTabChange}
                    variant={isMobile ? "scrollable" : "standard"}
                    scrollButtons="auto"
                    allowScrollButtonsMobile
                    sx={{
                      mb: 3,
                      "& .MuiTab-root": {
                        fontWeight: 600,
                        textTransform: "none",
                        fontSize: { xs: "0.9rem", md: "1rem" },
                        minWidth: { xs: "auto", md: 120 },
                      },
                    }}
                  >
                    <Tab label="Thông số kỹ thuật" />
                    <Tab label="Mô tả sản phẩm" />
                    <Tab label="Đánh giá" />
                    <Tab label="Chính sách bảo hành" />
                  </Tabs>

                  {tabValue === 0 && (
                    <Box>
                      <Grid container spacing={2}>
                        {Object.entries(product.specifications).map(([key, value], index) => (
                          <Grid size={{ xs: 12, sm: 6 }} key={index}>
                            <Box sx={{ 
                              display: "flex", 
                              justifyContent: "space-between", 
                              p: 2, 
                              bgcolor: index % 2 === 0 ? "background.paper" : "primary.light",
                              borderRadius: "8px",
                            }}>
                              <Typography variant="body2" sx={{ color: "text.secondary", fontWeight: 500 }}>
                                {key}
                              </Typography>
                              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {value}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  )}

                  {tabValue === 1 && (
                    <Box>
                      <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 2 }}>
                        {product.description}
                      </Typography>
                      <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
                        Tính năng nổi bật:
                      </Typography>
                      <Box component="ul" sx={{ pl: 2, m: 0 }}>
                        {product.features.map((feature, index) => (
                          <li key={index}>
                            <Typography variant="body2">{feature}</Typography>
                          </li>
                        ))}
                      </Box>
                    </Box>
                  )}

                  {tabValue === 2 && (
                    <Box>
                      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                        <Rating value={product.rating} precision={0.1} size="large" readOnly />
                        <Typography variant="h6" sx={{ ml: 1, fontWeight: 600 }}>
                          {product.rating}/5
                        </Typography>
                        <Typography variant="body2" sx={{ ml: 1, color: "text.secondary" }}>
                          ({product.reviews} đánh giá)
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        Sản phẩm chưa có đánh giá chi tiết. Hãy là người đầu tiên đánh giá sản phẩm này!
                      </Typography>
                    </Box>
                  )}

                  {tabValue === 3 && (
                    <Box>
                      <Accordion defaultExpanded>
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Chính sách bảo hành
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="body2" sx={{ mb: 2 }}>
                            {product.warranty}
                          </Typography>
                          <Typography variant="body2">
                            Sản phẩm được bảo hành chính hãng tại tất cả các trung tâm bảo hành trên toàn quốc. 
                            Mang theo hóa đơn mua hàng và phiếu bảo hành khi yêu cầu dịch vụ.
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                      <Accordion>
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Chính sách vận chuyển
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="body2">
                            {product.shipping}. Đối với khách hàng ở tỉnh thành khác, phí vận chuyển được tính theo khoảng cách và 
                            cân nặng của sản phẩm. Thời gian giao hàng dự kiến từ 2-5 ngày làm việc.
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                      <Accordion>
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Chính sách đổi trả
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="body2">
                            {product.returnPolicy}. Sản phẩm phải còn nguyên vẹn, không trầy xước, 
                            không hư hỏng và đầy đủ phụ kiện đi kèm. Liên hệ hotline 1800-xxxx để được hướng dẫn đổi trả.
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                    </Box>
                  )}
                </Grid>
              </Grid>
            </Card>
          </Fade>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default ProductDetail