import { Box, Container, Grid, Typography, Link, IconButton, Divider, Stack, createTheme, ThemeProvider } from "@mui/material"
import { Phone, Email, LocationOn, Facebook, Instagram, YouTube, WhatsApp } from "@mui/icons-material"

// Define the kitchenTheme for consistency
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
      background: "linear-gradient(135deg, #fbf1f1ff 0%, #ffffffff 100%)",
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
    MuiLink: {
      styleOverrides: {
        root: {
          transition: "color 0.3s ease, text-decoration 0.3s ease",
          "&:hover": {
            textDecoration: "underline",
          },
        },
      },
    },
  },
})

const FooterClient = () => {
  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box
        component="footer"
        sx={{
          background: "linear-gradient(180deg, #e11d48 0%, #be123c 100%)", // Use theme colors
          color: "white",
          mt: "auto",
          pt: { xs: 6, md: 8 },
          pb: 4,
          boxShadow: "0 -4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 4, md: 6 }} columns={12}>
            {/* Company Info */}
            <Grid sx={{ gridColumn: { xs: 'span 12', sm: 'span 6', md: 'span 3' } }}>
              <Typography
                variant="h6" // Use theme's h6 for gradient text
                sx={{
                  fontSize: { xs: "1.5rem", md: "1.75rem" },
                  mb: 3,
                }}
              >
                Kitchen Pro
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  mb: 3,
                  color: "rgba(255,255,255,0.9)",
                  lineHeight: 1.7,
                  fontSize: { xs: "0.95rem", md: "1rem" },
                }}
              >
                Chuyên cung cấp thiết bị nhà bếp chất lượng cao, phục vụ nhu cầu nấu nướng của mọi gia đình Việt Nam.
              </Typography>
              <Stack direction="row" spacing={1.5} sx={{ flexWrap: "wrap" }}>
                {[Facebook, Instagram, YouTube, WhatsApp].map((Icon, index) => (
                  <IconButton
                    key={index}
                    sx={{
                      color: "white",
                      backgroundColor: "rgba(255,255,255,0.1)",
                      "&:hover": {
                        backgroundColor: "rgba(255,255,255,0.2)",
                        transform: "translateY(-1px)", // Match theme hover
                        boxShadow: "0 4px 12px rgba(225, 29, 72, 0.1)", // Match theme shadow
                      },
                    }}
                  >
                    <Icon />
                  </IconButton>
                ))}
              </Stack>
            </Grid>

            {/* Quick Links */}
            <Grid sx={{ gridColumn: { xs: 'span 12', sm: 'span 6', md: 'span 2' } }}>
              <Typography
                variant="h6"
                sx={{
                  color: "white",
                  mb: 3,
                  fontSize: { xs: "1.2rem", md: "1.3rem" },
                }}
              >
                Liên Kết
              </Typography>
              <Stack spacing={1.5}>
                {["Trang Chủ", "Sản Phẩm", "Về Chúng Tôi", "Liên Hệ", "Blog"].map((item) => (
                  <Link
                    key={item}
                    href="#"
                    sx={{
                      color: "rgba(255,255,255,0.8)",
                      textDecoration: "none",
                      fontSize: "1rem",
                      "&:hover": {
                        color: "white",
                      },
                    }}
                  >
                    {item}
                  </Link>
                ))}
              </Stack>
            </Grid>

            {/* Product Categories */}
            <Grid sx={{ gridColumn: { xs: 'span 12', sm: 'span 6', md: 'span 3' } }}>
              <Typography
                variant="h6"
                sx={{
                  color: "white",
                  mb: 3,
                  fontSize: { xs: "1.2rem", md: "1.3rem" },
                }}
              >
                Danh Mục
              </Typography>
              <Stack spacing={1.5}>
                {["Nồi Cơm Điện", "Bếp Từ", "Máy Xay Sinh Tố", "Lò Vi Sóng", "Dụng Cụ Nhà Bếp"].map((item) => (
                  <Link
                    key={item}
                    href="#"
                    sx={{
                      color: "rgba(255,255,255,0.8)",
                      textDecoration: "none",
                      fontSize: "1rem",
                      "&:hover": {
                        color: "white",
                      },
                    }}
                  >
                    {item}
                  </Link>
                ))}
              </Stack>
            </Grid>

            {/* Contact Info */}
            <Grid sx={{ gridColumn: { xs: 'span 12', sm: 'span 6', md: 'span 4' } }}>
              <Typography
                variant="h6"
                sx={{
                  color: "white",
                  mb: 3,
                  fontSize: { xs: "1.2rem", md: "1.3rem" },
                }}
              >
                Thông Tin Liên Hệ
              </Typography>
              <Stack spacing={2.5}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <LocationOn sx={{ color: "white", fontSize: "1.3rem" }} />
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)" }}>
                    123 Đường ABC, Quận 1, TP.HCM
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Phone sx={{ color: "white", fontSize: "1.3rem" }} />
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)" }}>
                    Hotline: 1900 1234
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <Email sx={{ color: "white", fontSize: "1.3rem" }} />
                  <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)" }}>
                    info@kitchenpro.vn
                  </Typography>
                </Box>
                <Box
                  sx={{
                    mt: 3,
                    p: 3,
                    background: "rgba(255,255,255,0.95)",
                    borderRadius: 3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                >
                  <Typography variant="body2" sx={{ color: "primary.main", fontWeight: "bold", mb: 1 }}>
                    🚚 Miễn phí vận chuyển
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.9rem" }}>
                    Cho đơn hàng từ 500.000đ
                  </Typography>
                </Box>
              </Stack>
            </Grid>
          </Grid>

          <Divider
            sx={{
              my: 5,
              borderColor: "rgba(255,255,255,0.2)",
              borderWidth: 1,
            }}
          />

          {/* Bottom Section */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: "center",
              gap: 3,
            }}
          >
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.9)", fontSize: "1rem" }}>
              © 2025 Kitchen Pro. Tất cả quyền được bảo lưu.
            </Typography>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 2, sm: 4 }}
              sx={{ textAlign: { xs: "center", sm: "left" } }}
            >
              {["Chính Sách Bảo Mật", "Điều Khoản Sử Dụng", "Chính Sách Đổi Trả"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    textDecoration: "none",
                    fontSize: "0.95rem",
                    "&:hover": {
                      color: "white",
                    },
                  }}
                >
                  {item}
                </Link>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default FooterClient