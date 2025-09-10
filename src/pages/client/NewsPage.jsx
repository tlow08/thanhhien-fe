import React, { useState, useEffect } from "react"
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  Pagination,
  TextField,
  createTheme,
  ThemeProvider,
  useMediaQuery,
} from "@mui/material"
import { Newspaper, Search } from "@mui/icons-material"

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
    h5: {
      fontWeight: 700,
      color: "#1f2937",
    },
    body2: {
      fontSize: { xs: "0.8rem", sm: "0.875rem", md: "0.9rem" },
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
          padding: { xs: "8px 16px", md: "10px 20px" },
          fontSize: { xs: "0.85rem", md: "0.9rem" },
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          fontWeight: 600,
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 6px 16px rgba(225, 29, 72, 0.2)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 12px 32px rgba(225, 29, 72, 0.15)",
          },
        },
      },
    },
    MuiPagination: {
      styleOverrides: {
        root: {
          "& .MuiPaginationItem-root": {
            borderRadius: "8px",
            fontSize: { xs: "0.85rem", md: "0.9rem" },
            "&:hover": {
              bgcolor: "primary.light",
            },
            "&.Mui-selected": {
              bgcolor: "primary.main",
              color: "white",
              "&:hover": {
                bgcolor: "primary.dark",
              },
            },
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
              borderColor: "#e11d48",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#e11d48",
              borderWidth: "2px",
            },
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "#e11d48",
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

const NewsPage = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const itemsPerPage = 6 // Number of articles per page

  const newsItems = [
    {
      id: 1,
      title: "Cập Nhật Công Nghệ Bếp Mới Nhất 2025",
      image: "https://afamilycdn.com/zoom/480_300/150157425591193600/2025/5/21/avatar1747804314170-1747804314313947338233-0-45-315-549-crop-174780433143538779809.png",
      summary: "Khám phá những cải tiến mới nhất trong công nghệ bếp hiện đại, tiết kiệm năng lượng và an toàn.",
      date: "2025-09-01",
      url: "/news/technology-update-2025",
    },
    {
      id: 2,
      title: "Mẹo Chọn Bếp Phù Hợp Cho Gia Đình",
      image: "https://bizweb.dktcdn.net/100/427/122/articles/bep-tu-don-1619-kalpen-6.jpg?v=1697104886827",
      summary: "Hướng dẫn chi tiết giúp bạn chọn loại bếp phù hợp với nhu cầu và không gian bếp.",
      date: "2025-09-02",
      url: "/news/choose-kitchen-appliance",
    },
    {
      id: 3,
      title: "Xu Hướng Thiết Kế Nhà Bếp 2025",
      image: "https://tubepdep.studio/wp-content/uploads/2021/07/thi-cong-noi-that-tan-binh.jpg",
      summary: "Những xu hướng thiết kế nhà bếp mới nhất mang lại sự tiện nghi và thẩm mỹ.",
      date: "2025-09-03",
      url: "/news/kitchen-design-trends",
    },
    {
      id: 4,
      title: "Cách Bảo Trì Bếp Gas Hiệu Quả",
      image: "https://german.vn/uploads/images/tin-tuc--577238257.jpg",
      summary: "Học cách bảo trì bếp gas để tăng độ bền và đảm bảo an toàn khi sử dụng.",
      date: "2025-09-04",
      url: "/news/gas-stove-maintenance",
    },
    {
      id: 5,
      title: "Ưu Đãi Đặc Biệt Tháng 9",
      image: "https://cdn-images.vtv.vn/zoom/554_346/2022/10/13/photo-6-1665659384087709281521-crop-16656595627271785369600.jpg",
      summary: "Nhanh tay nhận ưu đãi lên đến 30% cho các sản phẩm bếp trong tháng này!",
      date: "2025-09-05",
      url: "/news/september-promotion",
    },
    {
      id: 6,
      title: "Công Thức Nấu Ăn Với Bếp Từ",
      image: "https://rinnai-rongviet.com.vn/files/news/rj-554s-sv-bep-gas-nhap-khau-tu-nhat-ban-2p6gzyy1.jpg",
      summary: "Khám phá các công thức nấu ăn ngon miệng, dễ làm với bếp từ hiện đại.",
      date: "2025-09-06",
      url: "/news/induction-cooking-recipes",
    },
    {
      id: 7,
      title: "Công Thức Nấu Ăn Với Bếp Từ",
      image: "https://rinnai-rongviet.com.vn/files/news/rj-554s-sv-bep-gas-nhap-khau-tu-nhat-ban-2p6gzyy1.jpg",
      summary: "Khám phá các công thức nấu ăn ngon miệng, dễ làm với bếp từ hiện đại.",
      date: "2025-09-07",
      url: "/news/induction-cooking-recipes-2",
    },
  ]

  // Filter and sort news items
  const filteredNewsItems = newsItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase())
  )
  const sortedNewsItems = [...filteredNewsItems].sort((a, b) => new Date(b.date) - new Date(a.date))

  // Calculate pagination
  const totalPages = Math.ceil(sortedNewsItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentItems = sortedNewsItems.slice(startIndex, startIndex + itemsPerPage)

  // Reset page to 1 when search query changes
  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery])

  const handlePageChange = (event, value) => {
    setCurrentPage(value)
    window.scrollTo({ top: 0, behavior: "smooth" }) // Scroll to top on page change
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  const isXs = useMediaQuery("(max-width:600px)")

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: { xs: 2, sm: 3, md: 6 } }}>
        <Container maxWidth="lg">
          {/* Header Section */}
          <Box sx={{ textAlign: "center", mb: { xs: 3, sm: 4, md: 6 } }}>
            <Chip
              icon={<Newspaper />}
              label="Tin Tức Mới Nhất"
              sx={{
                bgcolor: "primary.light",
                color: "primary.main",
                fontWeight: 600,
                mb: 2,
                px: { xs: 1.5, md: 2 },
                py: { xs: 0.5, md: 1 },
                fontSize: { xs: "0.75rem", md: "0.875rem" },
              }}
            />
            <Typography
              variant="h6"
              sx={{
                fontSize: { xs: "1.5rem", sm: "2rem", md: "2.75rem" },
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
              Tin Tức Từ Kitchen Pro
            </Typography>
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
              Cập nhật những tin tức mới nhất về công nghệ bếp, xu hướng nhà bếp, và các ưu đãi hấp dẫn từ Kitchen Pro.
            </Typography>
          </Box>

          {/* Search Bar */}
          <Box sx={{ maxWidth: { xs: "100%", sm: "500px" }, mx: "auto", mb: { xs: 3, md: 4 } }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Tìm kiếm tin tức..."
              value={searchQuery}
              onChange={handleSearchChange}
              size={isXs ? "small" : "medium"}
              InputProps={{
                startAdornment: (
                  <Search sx={{ color: "text.secondary", mr: 1, fontSize: { xs: 20, md: 24 } }} />
                ),
              }}
              aria-label="Search news articles"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
              }}
            />
          </Box>

          {/* News Grid */}
          {currentItems.length > 0 ? (
            <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
              {currentItems.map((news) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={news.id}>
                  <Card
                    sx={{
                      height: "100%",
                      cursor: "pointer",
                      border: `2px solid ${kitchenTheme.palette.primary.light}`,
                      "&:hover": {
                        transform: "translateY(-4px)",
                        border: `2px solid ${kitchenTheme.palette.primary.main}`,
                        boxShadow: "0 12px 32px rgba(225, 29, 72, 0.15)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        height: { xs: 140, sm: 160, md: 180, lg: 200 },
                        backgroundImage: `url(${news.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        position: "relative",
                        "&::after": {
                          content: '""',
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          bottom: 12,
                          left: 12,
                          right: 12,
                          zIndex: 1,
                          color: "white",
                        }}
                      >
                        <Typography
                          variant="h5"
                          sx={{
                            fontWeight: "bold",
                            mb: 0.5,
                            color: "white",
                            fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem", lg: "1.25rem" },
                          }}
                        >
                          {news.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            opacity: 0.9,
                            fontSize: { xs: "0.7rem", sm: "0.75rem", md: "0.8rem" },
                          }}
                        >
                          {new Date(news.date).toLocaleDateString("vi-VN", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })}
                        </Typography>
                      </Box>
                    </Box>

                    <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "text.secondary",
                          lineHeight: 1.6,
                          textAlign: "center",
                          mb: 2,
                          fontSize: { xs: "0.8rem", sm: "0.85rem", md: "0.9rem" },
                        }}
                      >
                        {news.summary}
                      </Typography>
                      <Button
                        variant="contained"
                        sx={{
                          bgcolor: "primary.main",
                          color: "white",
                          "&:hover": { bgcolor: "primary.dark" },
                          width: "100%",
                          fontSize: { xs: "0.8rem", md: "0.9rem" },
                        }}
                        href={news.url}
                        aria-label={`Read more about ${news.title}`}
                      >
                        Xem Thêm
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Typography
              variant="body2"
              sx={{
                textAlign: "center",
                color: "text.secondary",
                fontSize: { xs: "0.9rem", md: "1rem" },
                py: 4,
              }}
            >
              Không tìm thấy tin tức phù hợp với tìm kiếm của bạn.
            </Typography>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: { xs: 3, md: 4 } }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={handlePageChange}
                color="primary"
                size={isXs ? "small" : "medium"}
                showFirstButton
                showLastButton
                sx={{
                  "& .MuiPagination-ul": {
                    gap: { xs: "4px", md: "8px" },
                  },
                }}
                aria-label="News page navigation"
              />
            </Box>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default NewsPage