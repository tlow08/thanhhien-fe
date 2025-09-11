import React, { useState } from "react"
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  IconButton,
  createTheme,
  ThemeProvider,
  useMediaQuery,
} from "@mui/material"
import { Search, ArrowBack } from "@mui/icons-material"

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
      fontSize: "1.5rem", // Fixed size, overridden in component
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
      fontSize: { xs: "1.1rem", sm: "1.25rem", md: "1.5rem" },
      color: "text.primary",
    },
    body1: {
      fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
      lineHeight: 1.6,
      color: "text.primary",
    },
    body2: {
      fontSize: { xs: "0.75rem", sm: "0.875rem", md: "0.9rem" },
      fontWeight: 500,
      color: "text.secondary",
    },
    caption: {
      fontSize: { xs: "0.7rem", sm: "0.8rem", md: "0.85rem" },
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
          padding: { xs: "6px 12px", md: "8px 16px" },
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
          border: "1px solid #fdf2f8", // palette.primary.light
          overflow: "hidden",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: "0 12px 24px rgba(225, 29, 72, 0.15)",
            border: "1px solid #e11d48", // palette.primary.main
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",
            "&:hover fieldset": {
              borderColor: "#e11d48", // palette.primary.main
            },
            "&.Mui-focused fieldset": {
              borderColor: "#e11d48", // palette.primary.main
              borderWidth: "2px",
            },
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "#e11d48", // palette.primary.main
          },
          "& .MuiInputBase-input": {
            fontSize: { xs: "0.85rem", md: "0.9rem" },
            padding: { xs: "10px", md: "12px" },
          },
        },
      },
    },
  },
})

const OrderTracking = () => {
  const [orderId, setOrderId] = useState("")
  const [order, setOrder] = useState(null)
  const [error, setError] = useState("")
  const isXs = useMediaQuery("(max-width:600px)")

  // Mock order data
  const orders = [
    {
      id: "ORDER123",
      status: "Đã giao",
      date: "2025-09-10",
      items: [
        {
          name: "Bếp Gas Rinnai RV-365GM",
          image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
          price: 2490000,
          quantity: 1,
        },
        {
          name: "Nồi Cơm Điện Toshiba RC-18NMF",
          image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
          price: 1690000,
          quantity: 2,
        },
      ],
      total: 5870000,
      shipping: {
        name: "Nguyễn Văn A",
        address: "123 Đường Láng, Đống Đa, Hà Nội",
        phone: "0901234567",
      },
    },
    {
      id: "ORDER456",
      status: "Đang xử lý",
      date: "2025-09-09",
      items: [
        {
          name: "Bếp Từ Electrolux EHI7280BA",
          image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733",
          price: 3990000,
          quantity: 1,
        },
      ],
      total: 3990000,
      shipping: {
        name: "Trần Thị B",
        address: "456 Lê Lợi, TP. Hồ Chí Minh",
        phone: "0912345678",
      },
    },
  ]

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(price)
  }

  const handleSearch = () => {
    if (!orderId.trim()) {
      setError("Vui lòng nhập mã đơn hàng")
      setOrder(null)
      return
    }
    const foundOrder = orders.find((o) => o.id.toLowerCase() === orderId.trim().toLowerCase())
    if (foundOrder) {
      setOrder(foundOrder)
      setError("")
    } else {
      setOrder(null)
      setError("Không tìm thấy đơn hàng với mã này")
    }
  }

  const handleBack = () => {
    console.log("Navigating back to ShopPage")
    // In real app, use router.push("/shop") or navigate("/shop")
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: { xs: 2, sm: 3, md: 6 } }}>
        <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 2, md: 3 } }}>
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: { xs: 3, sm: 4, md: 6 } }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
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
                Tra Cứu Đơn Hàng
              </Typography>
            </Box>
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
              Nhập mã đơn hàng để kiểm tra trạng thái đơn hàng của bạn một cách nhanh chóng và dễ dàng.
            </Typography>
          </Box>

          {/* Input Section */}
          <Box sx={{ maxWidth: { xs: "100%", sm: "500px" }, mx: "auto", mb: { xs: 3, md: 4 } }}>
            <Grid container spacing={2} alignItems="center">
              <Grid size={{ xs: 12, sm: 8 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  placeholder="Nhập mã đơn hàng (VD: ORDER123)"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  size={isXs ? "small" : "medium"}
                  InputProps={{
                    startAdornment: (
                      <Search sx={{ color: "text.secondary", mr: 1, fontSize: { xs: 20, md: 24 } }} />
                    ),
                  }}
                  aria-label="Enter order ID to track"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      bgcolor: "background.paper",
                    },
                  }}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    bgcolor: "primary.main",
                    "&:hover": { bgcolor: "primary.dark" },
                    py: { xs: 1, md: 1.5 },
                    fontSize: { xs: "0.8rem", md: "0.9rem" },
                  }}
                  onClick={handleSearch}
                  aria-label="Track order"
                >
                  Tra Cứu
                </Button>
              </Grid>
            </Grid>
            {error && (
              <Typography variant="body2" sx={{ color: "error.main", mt: 1, textAlign: "center" }}>
                {error}
              </Typography>
            )}
          </Box>

          {/* Order Details */}
          {order && (
            <Card sx={{ p: { xs: 2, sm: 3, md: 4 } }} aria-labelledby="order-details-title" aria-describedby="order-details-content">
              <Typography variant="h5" id="order-details-title" sx={{ mb: 2, fontWeight: 600 }}>
                Chi Tiết Đơn Hàng #{order.id}
              </Typography>
              <Grid container spacing={{ xs: 2, md: 3 }}>
                {/* Order Info */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ p: { xs: 1, sm: 2 } }}>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      Trạng thái: <Chip
                        label={order.status}
                        size="small"
                        sx={{
                          bgcolor: order.status === "Đã giao" ? "primary.main" : "secondary.main",
                          color: "white",
                          fontWeight: 600,
                        }}
                      />
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      Ngày đặt hàng: {new Date(order.date).toLocaleDateString("vi-VN", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                      })}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      Tổng tiền: <strong>{formatPrice(order.total)}</strong>
                    </Typography>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                      Thông Tin Giao Hàng
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      Tên: {order.shipping.name}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      Địa chỉ: {order.shipping.address}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 1 }}>
                      Số điện thoại: {order.shipping.phone}
                    </Typography>
                  </Box>
                </Grid>

                {/* Order Items */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                    Sản Phẩm
                  </Typography>
                  <Box id="order-details-content" sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {order.items.map((item, index) => (
                      <Box key={index} sx={{ display: "flex", gap: 2 }}>
                        <CardMedia
                          component="img"
                          image={item.image}
                          alt={item.name}
                          sx={{
                            width: { xs: 80, sm: 100, md: 120 },
                            height: { xs: 80, sm: 100, md: 120 },
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                        <Box sx={{ flexGrow: 1 }}>
                          <Typography variant="body1" sx={{ fontWeight: 500, mb: 0.5 }}>
                            {item.name}
                          </Typography>
                          <Typography variant="body2" sx={{ mb: 0.5 }}>
                            Đơn giá: {formatPrice(item.price)}
                          </Typography>
                          <Typography variant="body2">
                            Số lượng: {item.quantity}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Card>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default OrderTracking