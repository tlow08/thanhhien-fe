import { useState, useEffect } from "react"
import { Box, Typography, createTheme, ThemeProvider } from "@mui/material"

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

const BrandShowcaseSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const brands = [
    {
      id: 1,
      name: "Rinnai",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu6SJ7PORmWuHDfFonPjUwIfSBjldKy52hXw&s",
      description: "Thương hiệu bếp gas hàng đầu Nhật Bản",
    },
    {
      id: 2,
      name: "Electrolux",
      logo: "https://cdn.tgdd.vn//News/0//thuong-hieu-electrolux-cua-nuoc-nao-co-tot-khong-1-730x344.jpg",
      description: "Thiết bị bếp cao cấp từ Thụy Điển",
    },
    {
      id: 3,
      name: "Bosch",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Bosch-logo.svg/1280px-Bosch-logo.svg.png",
      description: "Công nghệ bếp từ tiên tiến từ Đức",
    },
    {
      id: 4,
      name: "Panasonic",
      logo: "https://logos-world.net/wp-content/uploads/2023/03/Panasonic-Logo.jpg",
      description: "Đa dạng sản phẩm bếp chất lượng cao",
    },
    {
      id: 5,
      name: "Sunhouse",
      logo: "https://upload.wikimedia.org/wikipedia/vi/e/ed/Logo_cong_ty_sunhouse.png",
      description: "Thương hiệu bếp uy tín tại Việt Nam",
    },
    {
      id: 6,
      name: "Kangaroo",
      logo: "https://kangaroo.vn/wp-content/uploads/2017/10/18_68.jpg",
      description: "Bếp từ và phụ kiện hiện đại",
    },
    {
      id: 7,
      name: "Bluestone",
      logo: "https://cdn11.dienmaycholon.vn/filewebdmclnew/public/userupload/files/news/gia-dung/BLUEST~1.JPG",
      description: "Thiết bị bếp thông minh",
    },
    {
      id: 8,
      name: "Malloca",
      logo: "https://beproyal.com/wp-content/uploads/2021/03/logo-malloca.jpg",
      description: "Bếp gas an toàn, tiết kiệm",
    },
  ]

  // Auto-scroll effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % brands.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [brands.length])

  const itemsPerView = 5

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.paper", py: 4 }}>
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
              Thương Hiệu Uy Tín
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 2 }}>
              Đối tác với các thương hiệu hàng đầu thế giới
            </Typography>
          </Box>

          {/* Desktop Brand Slider */}
          <Box sx={{ display: { xs: "none", md: "block" } }}>
            <Box sx={{ overflow: "hidden", position: "relative" }}>
              <Box
                sx={{
                  display: "flex",
                  gap: 3,
                  transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                  transition: "transform 0.5s ease-in-out",
                  width: `${(brands.length * 100) / itemsPerView}%`,
                }}
              >
                {brands.concat(brands).map((brand, index) => (
                  <Box
                    key={`${brand.id}-${index}`}
                    sx={{
                      minWidth: `${100 / itemsPerView}%`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      p: 3,
                      bgcolor: "background.default",
                      borderRadius: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 8px 24px rgba(225, 29, 72, 0.15)",
                        border: "2px solid primary.main",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 120,
                        height: 80,
                        backgroundImage: `url(${brand.logo})`,
                        backgroundSize: "contain",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        mb: 2,
                        // filter: "grayscale(100%)",
                        transition: "filter 0.3s ease",
                        "&:hover": {
                          filter: "grayscale(0%)",
                        },
                      }}
                    />
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: "600",
                        color: "primary.main",
                        mb: 1,
                        textAlign: "center",
                        fontSize: "1rem",
                      }}
                    >
                      {brand.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        textAlign: "center",
                        lineHeight: 1.4,
                      }}
                    >
                      {brand.description}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* Mobile Brand Grid */}
          <Box sx={{ display: { xs: "grid", md: "none" }, gridTemplateColumns: "repeat(2, 1fr)", gap: 2 }}>
            {brands.slice(0, 6).map((brand) => (
              <Box
                key={brand.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  p: 2,
                  bgcolor: "background.default",
                  borderRadius: 2,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                    boxShadow: "0 4px 12px rgba(225, 29, 72, 0.15)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 50,
                    backgroundImage: `url(${brand.logo})`,
                    backgroundSize: "contain",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                    mb: 1,
                    filter: "grayscale(50%)",
                  }}
                />
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: "600",
                    color: "primary.main",
                    textAlign: "center",
                    fontSize: "0.9rem",
                  }}
                >
                  {brand.name}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Brand Statistics */}
          <Box sx={{ mt: 6, display: "flex", justifyContent: "center", gap: 4, flexWrap: "wrap" }}>
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h3" sx={{ fontWeight: "bold", color: "primary.main", mb: 1 }}>
                50+
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Thương hiệu đối tác
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h3" sx={{ fontWeight: "bold", color: "primary.main", mb: 1 }}>
                1000+
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Sản phẩm chính hãng
              </Typography>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h3" sx={{ fontWeight: "bold", color: "primary.main", mb: 1 }}>
                15+
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                Năm kinh nghiệm
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default BrandShowcaseSlider