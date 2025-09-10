import React, { useState } from "react"
import {
  Box,
  Container,
  Grid,
  Typography,
  Slider,
  Select,
  MenuItem,
  Button,
  Chip,
  Rating,
  Pagination,
  FormControl,
  InputLabel,
  createTheme,
  ThemeProvider,
  useMediaQuery,
  IconButton,
  Paper,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Divider
} from "@mui/material"
import { styled } from "@mui/material/styles"
import { ShoppingCart, Favorite, Visibility, FilterList, Sort } from "@mui/icons-material"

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
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "16px",
          overflow: "hidden",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: "0 12px 24px rgba(225, 29, 72, 0.15)",
          }
        }
      }
    }
  },
})

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}))

const FilterSection = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  padding: theme.spacing(2.5),
  borderRadius: "16px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  height: "fit-content",
  position: "sticky",
  top: "20px",
}))

const ProductCard = styled(Card)(({ theme }) => ({
  border: `1px solid ${theme.palette.primary.light}`,
  height: "100%",
  display: "flex",
  flexDirection: "column",
  "&:hover": {
    border: `1px solid ${theme.palette.primary.main}`,
    "& .product-actions": {
      opacity: 1,
    }
  },
}))

const ShopPage = () => {
  const [priceRange, setPriceRange] = useState([0, 10000000])
  const [category, setCategory] = useState("")
  const [brand, setBrand] = useState("")
  const [sortOption, setSortOption] = useState("newest")
  const [currentPage, setCurrentPage] = useState(1)
  const isXs = useMediaQuery("(max-width:600px)")
  const itemsPerPage = 9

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
      category: "Bếp Từ",
      brand: "Electrolux",
      dateAdded: "2025-08-15",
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
      category: "Bếp Gas",
      brand: "Sunhouse",
      dateAdded: "2025-07-20",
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
      category: "Bếp Từ",
      brand: "Bosch",
      dateAdded: "2025-06-10",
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
      category: "Bếp Gas",
      brand: "Kangaroo",
      dateAdded: "2025-05-15",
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
      category: "Bếp Từ",
      brand: "Panasonic",
      dateAdded: "2025-09-05",
    },
    {
      id: 7,
      name: "Nồi Cơm Điện Toshiba RC-18NMF",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 1990000,
      salePrice: 1690000,
      rating: 4.7,
      reviews: 200,
      sold: 1100,
      badge: "Giá tốt",
      category: "Nồi Cơm Điện",
      brand: "Toshiba",
      dateAdded: "2025-08-01",
    },
    {
      id: 8,
      name: "Máy Xay Sinh Tố Philips HR2221",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 1490000,
      salePrice: 1290000,
      rating: 4.5,
      reviews: 145,
      sold: 950,
      badge: "Ưa chuộng",
      category: "Máy Xay Sinh Tố",
      brand: "Philips",
      dateAdded: "2025-07-01",
    },
    {
      id: 9,
      name: "Lò Vi Sóng Samsung MS23K3513AS",
      image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
      originalPrice: 2590000,
      salePrice: 2290000,
      rating: 4.8,
      reviews: 180,
      sold: 1200,
      badge: "Cao cấp",
      category: "Lò Vi Sóng",
      brand: "Samsung",
      dateAdded: "2025-06-20",
    },
  ]

  // Filter and sort products
  const filteredProducts = products
    .filter((product) => product.salePrice >= priceRange[0] && product.salePrice <= priceRange[1])
    .filter((product) => (category ? product.category === category : true))
    .filter((product) => (brand ? product.brand === brand : true))
    .sort((a, b) => {
      if (sortOption === "price-high-to-low") return b.salePrice - a.salePrice
      if (sortOption === "price-low-to-high") return a.salePrice - b.salePrice
      if (sortOption === "newest") return new Date(b.dateAdded) - new Date(a.dateAdded)
      return 0
    })

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price)
  }

  const calculateDiscount = (original, sale) => {
    return Math.round(((original - sale) / original) * 100)
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: { xs: 2, md: 4 } }}>
        <Container maxWidth="xl">
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: "1.25rem", sm: "1.5rem", md: "2rem" },
              mb: { xs: 2, md: 4 },
              textAlign: "center",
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
                borderRadius: "2px"
              },
            }}
          >
            Cửa Hàng Thiết Bị Bếp
          </Typography>

          <Box sx={{ width: '100%' }}>
            <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
              {/* Filter Sidebar */}
              <Grid size={{ xs: 12, md: 3 }}>
                <FilterSection>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                    <FilterList sx={{ mr: 1, color: "primary.main" }} />
                    <Typography variant="h6" sx={{ fontSize: "1.2rem", fontWeight: 600 }}>
                      Bộ Lọc
                    </Typography>
                  </Box>

                  {/* Price Range Filter */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1.5, color: "text.primary" }}>
                      Khoảng Giá
                    </Typography>
                    <Slider
                      value={priceRange}
                      onChange={(e, newValue) => setPriceRange(newValue)}
                      valueLabelDisplay="auto"
                      valueLabelFormat={(value) => formatPrice(value)}
                      min={0}
                      max={10000000}
                      step={100000}
                      sx={{ color: "primary.main", mb: 1 }}
                    />
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>
                        {formatPrice(priceRange[0])}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "text.secondary" }}>
                        {formatPrice(priceRange[1])}
                      </Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Category Filter */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1, color: "text.primary" }}>
                      Danh Mục
                    </Typography>
                    <FormControl fullWidth size="small">
                      <Select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        displayEmpty
                        sx={{ borderRadius: "8px" }}
                      >
                        <MenuItem value="">Tất cả danh mục</MenuItem>
                        {["Bếp Gas", "Bếp Từ", "Nồi Cơm Điện", "Máy Xay Sinh Tố", "Lò Vi Sóng"].map((cat) => (
                          <MenuItem key={cat} value={cat}>
                            {cat}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Brand Filter */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1, color: "text.primary" }}>
                      Thương Hiệu
                    </Typography>
                    <FormControl fullWidth size="small">
                      <Select
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        displayEmpty
                        sx={{ borderRadius: "8px" }}
                      >
                        <MenuItem value="">Tất cả thương hiệu</MenuItem>
                        {["Rinnai", "Electrolux", "Sunhouse", "Bosch", "Kangaroo", "Panasonic", "Toshiba", "Philips", "Samsung"].map((br) => (
                          <MenuItem key={br} value={br}>
                            {br}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Box>

                  <Button
                    variant="contained"
                    fullWidth
                    sx={{
                      bgcolor: "primary.main",
                      "&:hover": { bgcolor: "primary.dark" },
                      borderRadius: "8px",
                      py: 1,
                      fontWeight: 600,
                    }}
                    onClick={() => setCurrentPage(1)}
                  >
                    Áp Dụng Bộ Lọc
                  </Button>
                </FilterSection>
              </Grid>

              {/* Product List */}
              <Grid size={{ xs: 12, md: 9 }}>
                {/* Sorting and Results Info */}
                <Box sx={{ 
                  display: "flex", 
                  justifyContent: "space-between", 
                  alignItems: "center", 
                  mb: 3,
                  flexDirection: { xs: "column", sm: "row" },
                  gap: { xs: 2, sm: 0 }
                }}>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    Hiển thị {paginatedProducts.length} của {filteredProducts.length} sản phẩm
                  </Typography>
                  
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Sort sx={{ mr: 1, color: "text.secondary", fontSize: "20px" }} />
                    <FormControl sx={{ minWidth: { xs: 120, md: 200 } }} size="small">
                      <Select
                        value={sortOption}
                        onChange={(e) => {
                          setSortOption(e.target.value)
                          setCurrentPage(1)
                        }}
                        sx={{ borderRadius: "8px" }}
                      >
                        <MenuItem value="newest">Mới Nhất</MenuItem>
                        <MenuItem value="price-high-to-low">Giá: Cao đến Thấp</MenuItem>
                        <MenuItem value="price-low-to-high">Giá: Thấp đến Cao</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </Box>

                {/* Product Grid */}
                {paginatedProducts.length > 0 ? (
                  <Box sx={{ width: '100%' }}>
                    <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                      {paginatedProducts.map((product) => (
                        <Grid size={{ xs: 6, sm: 6, md: 4 }} key={product.id}>
                          <ProductCard>
                            <Box sx={{ position: "relative", width: "100%", height: { xs: 180, sm: 200, md: 220 } }}>
                              <CardMedia
                                component="img"
                                image={product.image}
                                alt={product.name}
                                sx={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  borderRadius: "16px 16px 0 0",
                                }}
                              />
                              <Box sx={{ position: "absolute", top: 10, left: 10, display: "flex", flexDirection: "column", gap: 1 }}>
                                <Chip
                                  label={product.badge}
                                  size="small"
                                  sx={{
                                    bgcolor: "primary.main",
                                    color: "white",
                                    fontSize: "0.7rem",
                                    fontWeight: 600,
                                    height: "24px"
                                  }}
                                />
                                {product.originalPrice > product.salePrice && (
                                  <Chip
                                    label={`-${calculateDiscount(product.originalPrice, product.salePrice)}%`}
                                    size="small"
                                    sx={{
                                      bgcolor: "secondary.main",
                                      color: "white",
                                      fontSize: "0.7rem",
                                      fontWeight: 600,
                                      height: "24px"
                                    }}
                                  />
                                )}
                              </Box>
                              <Box 
                                className="product-actions"
                                sx={{
                                  position: "absolute",
                                  top: 10,
                                  right: 10,
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 1,
                                  opacity: 0,
                                  transition: "opacity 0.3s ease",
                                }}
                              >
                                <IconButton
                                  sx={{
                                    bgcolor: "white",
                                    color: "primary.main",
                                    width: "32px",
                                    height: "32px",
                                    "&:hover": { bgcolor: "primary.main", color: "white" },
                                  }}
                                >
                                  <Visibility fontSize="small" />
                                </IconButton>
                                <IconButton
                                  sx={{
                                    bgcolor: "white",
                                    color: "primary.main",
                                    width: "32px",
                                    height: "32px",
                                    "&:hover": { bgcolor: "primary.main", color: "white" },
                                  }}
                                >
                                  <Favorite fontSize="small" />
                                </IconButton>
                              </Box>
                            </Box>
                            <CardContent sx={{ flexGrow: 1, p: 2, pb: 1 }}>
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: 600,
                                  fontSize: "0.95rem",
                                  lineHeight: 1.3,
                                  height: "2.6rem",
                                  overflow: "hidden",
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  mb: 1
                                }}
                              >
                                {product.name}
                              </Typography>
                              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                                <Rating
                                  value={product.rating}
                                  precision={0.1}
                                  size="small"
                                  readOnly
                                />
                                <Typography
                                  variant="caption"
                                  sx={{
                                    ml: 0.5,
                                    color: "text.secondary",
                                  }}
                                >
                                  ({product.reviews})
                                </Typography>
                              </Box>
                              <Box sx={{ mb: 1 }}>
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
                                      fontSize: "0.8rem",
                                    }}
                                  >
                                    {formatPrice(product.originalPrice)}
                                  </Typography>
                                )}
                              </Box>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: "text.secondary",
                                  fontSize: "0.8rem",
                                }}
                              >
                                Đã bán: {product.sold.toLocaleString()}
                              </Typography>
                            </CardContent>
                            <CardActions sx={{ p: 2, pt: 0 }}>
                              <Button
                                fullWidth
                                variant="contained"
                                startIcon={<ShoppingCart />}
                                sx={{
                                  bgcolor: "primary.main",
                                  "&:hover": { bgcolor: "primary.dark" },
                                  borderRadius: "8px",
                                  py: 1,
                                  fontWeight: 600,
                                }}
                              >
                                Thêm vào giỏ
                              </Button>
                            </CardActions>
                          </ProductCard>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                ) : (
                  <Box sx={{ textAlign: "center", py: 8 }}>
                    <Typography variant="h6" sx={{ color: "text.secondary", mb: 2 }}>
                      Không tìm thấy sản phẩm nào phù hợp
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      Hãy thử điều chỉnh bộ lọc để xem thêm sản phẩm
                    </Typography>
                  </Box>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                    <Pagination
                      count={totalPages}
                      page={currentPage}
                      onChange={(e, page) => setCurrentPage(page)}
                      color="primary"
                      size={isXs ? "small" : "medium"}
                      sx={{
                        "& .MuiPaginationItem-root": {
                          borderRadius: "8px",
                          fontWeight: 600,
                        }
                      }}
                    />
                  </Box>
                )}
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default ShopPage