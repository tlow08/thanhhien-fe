"use client"

import { Box, Typography, Button, createTheme, ThemeProvider } from "@mui/material"
import { ArrowForward, LocalShipping, Security, Support } from "@mui/icons-material"

// Import the kitchenTheme for consistency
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
  },
})

const AdvertisementBanner = ({ type }) => {
  const bannerConfigs = {
    shipping: {
      title: "MIỄN PHÍ VẬN CHUYỂN",
      subtitle: "Cho đơn hàng từ 2 triệu đồng",
      description: "Giao hàng nhanh chóng trong 24h tại TP.HCM và Hà Nội",
      icon: LocalShipping,
      bgImage: "https://bizweb.dktcdn.net/100/301/093/themes/973373/assets/men_product_img.jpg?1755231416892",
      buttonText: "Xem chi tiết",
      gradient: "linear-gradient(135deg, rgba(251, 251, 251, 0.9), rgba(190, 18, 60, 0.8))", // Red-focused gradient
    },
    warranty: {
      title: "BẢO HÀNH CHÍNH HÃNG",
      subtitle: "Lên đến 5 năm cho một số sản phẩm",
      description: "Cam kết bảo hành chính hãng từ nhà sản xuất với dịch vụ hậu mãi tận tâm",
      icon: Security,
      bgImage: "https://file.hstatic.net/200000700229/collection/banner_collection_bu-08_2782d10f2b5647d090b64fbf70ff8321.png",
      buttonText: "Tìm hiểu thêm",
      gradient: "linear-gradient(135deg, rgba(225, 29, 72, 0.9), rgba(190, 18, 60, 0.8))", // Red-focused gradient
    },
    support: {
      title: "HỖ TRỢ 24/7",
      subtitle: "Tư vấn miễn phí từ chuyên gia",
      description: "Đội ngũ kỹ thuật viên giàu kinh nghiệm sẵn sàng hỗ trợ bạn mọi lúc",
      icon: Support,
      bgImage: "https://thienkimhome.com/application/upload/products/BANNER-TET-danh-muc44.jpg",
      buttonText: "Liên hệ ngay",
      gradient: "linear-gradient(135deg, rgba(225, 29, 72, 0.9), rgba(190, 18, 60, 0.8))", // Red-focused gradient
    },
    promotion: {
      title: "ƯU ĐÃI ĐẶC BIỆT",
      subtitle: "Giảm thêm 10% khi mua combo",
      description: "Mua bếp kèm phụ kiện để nhận ưu đãi tốt nhất. Số lượng có hạn!",
      icon: LocalShipping,
      bgImage: "https://bizweb.dktcdn.net/100/344/152/collections/banner-giovani-e6e7157f-4750-4cab-9f63-3148084b80c0.jpg?v=1553168202510",
      buttonText: "Mua ngay",
      gradient: "linear-gradient(135deg, rgba(225, 29, 72, 0.9), rgba(190, 18, 60, 0.8))", // Red-focused gradient
    },
  }

  const config = bannerConfigs[type]
  const IconComponent = config.icon

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ py: 3 }}>
        <Box sx={{ maxWidth: "1200px", mx: "auto", px: 2 }}>
          <Box
            sx={{
              position: "relative",
              height: { xs: 200, md: 250 },
              borderRadius: 3,
              overflow: "hidden",
              backgroundImage: `url(${config.bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              cursor: "pointer",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.02)",
                boxShadow: "0 12px 24px rgba(225, 29, 72, 0.15)", // Use red shadow
              },
            }}
          >
            {/* Overlay */}
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                // background: config.gradient,
              }}
            />

            {/* Content */}
            <Box
              sx={{
                position: "relative",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: { xs: 3, md: 6 },
                color: "white",
                zIndex: 2,
              }}
            >
              {/* Left Content */}
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <IconComponent sx={{ fontSize: { xs: "2rem", md: "3rem" }, mr: 2 }} />
                  <Box>
                    <Typography
                      variant="h6" // Use theme's h6 for gradient text
                      sx={{
                        fontSize: { xs: "1.5rem", md: "2rem" },
                        mb: 0.5,
                        textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                      }}
                    >
                      {config.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: { xs: "1rem", md: "1.2rem" },
                        opacity: 0.9,
                        textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                      }}
                    >
                      {config.subtitle}
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    mb: 3,
                    maxWidth: "500px",
                    lineHeight: 1.6,
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                  }}
                >
                  {config.description}
                </Typography>

                <Button
                  variant="contained"
                  endIcon={<ArrowForward />}
                  sx={{
                    bgcolor: "rgba(255,255,255,0.2)",
                    color: "white",
                    border: "2px solid rgba(255,255,255,0.3)",
                    px: 3,
                    py: 1,
                    fontSize: { xs: "0.9rem", md: "1rem" },
                    backdropFilter: "blur(10px)",
                    "&:hover": {
                      bgcolor: "primary.main", // Use red for hover
                      border: "2px solid rgba(255,255,255,0.5)",
                      transform: "translateY(-1px)", // Match theme's hover
                      boxShadow: "0 4px 12px rgba(225, 29, 72, 0.15)", // Match theme's shadow
                    },
                  }}
                >
                  {config.buttonText}
                </Button>
              </Box>

              {/* Right Decorative Element */}
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  justifyContent: "center",
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.1)",
                  border: "3px solid rgba(255,255,255,0.2)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <IconComponent sx={{ fontSize: "4rem", opacity: 0.8 }} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default AdvertisementBanner