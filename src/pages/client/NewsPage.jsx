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
  Modal,
  createTheme,
  ThemeProvider,
  useMediaQuery,
} from "@mui/material"
import { Newspaper, Search, Close } from "@mui/icons-material"

// Define palette separately to avoid circular reference
const palette = {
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
}

const kitchenTheme = createTheme({
  palette,
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 800,
      fontSize: "1.5rem",
      background: `linear-gradient(135deg, ${palette.primary.main} 0%, ${palette.secondary.main} 100%)`,
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
      letterSpacing: "-0.025em",
      "@supports not (-webkit-background-clip: text)": {
        color: palette.primary.main,
        background: "none",
      },
    },
    h5: {
      fontWeight: 700,
      color: palette.text.primary,
    },
    h4: {
      fontWeight: 700,
      color: palette.text.primary,
      lineHeight: 1.2,
    },
    body1: {
      fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
      lineHeight: 1.6,
      color: palette.text.primary,
    },
    body2: {
      fontSize: { xs: "0.75rem", sm: "0.875rem", md: "0.9rem" }, // Adjusted xs for narrower columns
      fontWeight: 500,
      color: palette.text.secondary,
    },
    caption: {
      fontSize: { xs: "0.65rem", sm: "0.8rem", md: "0.85rem" }, // Adjusted xs for narrower columns
      color: palette.text.secondary,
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
          padding: { xs: "6px 12px", md: "10px 20px" }, // Slightly smaller padding on xs
          fontSize: { xs: "0.75rem", md: "0.9rem" }, // Smaller font on xs
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          fontWeight: 600,
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: `0 6px 16px rgba(${parseInt(palette.primary.main.slice(1, 3), 16), parseInt(palette.primary.main.slice(3, 5), 16), parseInt(palette.primary.main.slice(5, 7), 16)}, 0.2)`,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          border: `2px solid ${palette.primary.light}`,
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            boxShadow: "0 12px 32px rgba(225, 29, 72, 0.15)",
            border: `2px solid ${palette.primary.main}`,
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
              bgcolor: palette.primary.light,
            },
            "&.Mui-selected": {
              bgcolor: palette.primary.main,
              color: "white",
              "&:hover": {
                bgcolor: palette.primary.dark,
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
              borderColor: palette.primary.main,
            },
            "&.Mui-focused fieldset": {
              borderColor: palette.primary.main,
              borderWidth: "2px",
            },
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: palette.primary.main,
          },
          "& .MuiInputBase-input": {
            fontSize: { xs: "0.85rem", md: "0.9rem" },
            padding: { xs: "10px", md: "12px" },
          },
        },
      },
    },
    MuiModal: {
      styleOverrides: {
        root: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        },
      },
    },
  },
})

const NewsPage = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [openModal, setOpenModal] = useState(false)
  const [selectedArticle, setSelectedArticle] = useState(null)
  const itemsPerPage = 6 // Number of articles per page

  const newsItems = [
    {
      id: 1,
      title: "Cập Nhật Công Nghệ Bếp Mới Nhất 2025",
      image: "https://afamilycdn.com/zoom/480_300/150157425591193600/2025/5/21/avatar1747804314170-1747804314313947338233-0-45-315-549-crop-174780433143538779809.png",
      summary: "Khám phá những cải tiến mới nhất trong công nghệ bếp hiện đại, tiết kiệm năng lượng và an toàn.",
      content:
        "Năm 2025 đánh dấu bước đột phá trong công nghệ bếp hiện đại với các cải tiến vượt bậc về hiệu suất, tiết kiệm năng lượng và an toàn. Các dòng bếp từ mới được tích hợp công nghệ cảm ứng thông minh, cho phép điều chỉnh nhiệt độ chính xác và nhanh chóng. Ngoài ra, bếp gas thế hệ mới sử dụng hệ thống đánh lửa tự động tiên tiến, giảm nguy cơ rò rỉ khí gas. Các thiết bị này không chỉ mang lại sự tiện nghi mà còn góp phần bảo vệ môi trường nhờ vào việc giảm lượng khí thải carbon. Hãy khám phá ngay những sản phẩm tiên tiến tại các cửa hàng của Kitchen Pro để nâng cấp không gian bếp của bạn!",
      date: "2025-09-01",
      url: "/news/technology-update-2025",
    },
    {
      id: 2,
      title: "Mẹo Chọn Bếp Phù Hợp Cho Gia Đình",
      image: "https://bizweb.dktcdn.net/100/427/122/articles/bep-tu-don-1619-kalpen-6.jpg?v=1697104886827",
      summary: "Hướng dẫn chi tiết giúp bạn chọn loại bếp phù hợp với nhu cầu và không gian bếp.",
      content:
        "Việc chọn một chiếc bếp phù hợp cho gia đình không chỉ dựa trên thiết kế mà còn cần xem xét nhu cầu sử dụng và không gian bếp. Bếp từ là lựa chọn tối ưu cho những gia đình muốn tiết kiệm điện và dễ vệ sinh, trong khi bếp gas phù hợp với các món ăn cần ngọn lửa mạnh. Hãy cân nhắc kích thước bếp, số vùng nấu, và các tính năng an toàn như khóa trẻ em. Ngoài ra, việc lựa chọn thương hiệu uy tín như Kitchen Pro sẽ đảm bảo chất lượng và dịch vụ hậu mãi tốt nhất.",
      date: "2025-09-02",
      url: "/news/choose-kitchen-appliance",
    },
    {
      id: 3,
      title: "Xu Hướng Thiết Kế Nhà Bếp 2025",
      image: "https://tubepdep.studio/wp-content/uploads/2021/07/thi-cong-noi-that-tan-binh.jpg",
      summary: "Những xu hướng thiết kế nhà bếp mới nhất mang lại sự tiện nghi và thẩm mỹ.",
      content:
        "Năm 2025, thiết kế nhà bếp tập trung vào sự tối giản, thông minh và bền vững. Các gam màu trung tính kết hợp với điểm nhấn từ kim loại ánh vàng hoặc đồng đang trở thành xu hướng. Bếp thông minh với các thiết bị kết nối IoT giúp điều khiển từ xa, trong khi vật liệu tái chế được sử dụng để tạo nên không gian thân thiện với môi trường. Hãy ghé thăm Kitchen Pro để khám phá các ý tưởng thiết kế mới nhất cho không gian bếp của bạn!",
      date: "2025-09-03",
      url: "/news/kitchen-design-trends",
    },
    {
      id: 4,
      title: "Cách Bảo Trì Bếp Gas Hiệu Quả",
      image: "https://german.vn/uploads/images/tin-tuc--577238257.jpg",
      summary: "Học cách bảo trì bếp gas để tăng độ bền và đảm bảo an toàn khi sử dụng.",
      content:
        "Bảo trì bếp gas định kỳ là yếu tố quan trọng để đảm bảo an toàn và tăng tuổi thọ thiết bị. Hãy kiểm tra các đầu đốt và ống dẫn gas thường xuyên để phát hiện rò rỉ. Vệ sinh bề mặt bếp bằng khăn mềm và dung dịch tẩy rửa nhẹ, tránh để thức ăn bám lâu. Ngoài ra, nên gọi kỹ thuật viên chuyên nghiệp từ Kitchen Pro mỗi 6 tháng để kiểm tra toàn diện hệ thống đánh lửa và van gas.",
      date: "2025-09-04",
      url: "/news/gas-stove-maintenance",
    },
    {
      id: 5,
      title: "Ưu Đãi Đặc Biệt Tháng 9",
      image: "https://cdn-images.vtv.vn/zoom/554_346/2022/10/13/photo-6-1665659384087709281521-crop-16656595627271785369600.jpg",
      summary: "Nhanh tay nhận ưu đãi lên đến 30% cho các sản phẩm bếp trong tháng này!",
      content:
        "Tháng 9 này, Kitchen Pro mang đến chương trình ưu đãi đặc biệt với giảm giá lên đến 30% cho tất cả các dòng bếp từ, bếp gas và phụ kiện nhà bếp. Đây là cơ hội tuyệt vời để nâng cấp không gian nấu nướng của bạn với các sản phẩm chất lượng cao, tiết kiệm năng lượng và an toàn. Hãy nhanh tay đến các cửa hàng Kitchen Pro hoặc truy cập website để nhận ưu đãi trước khi chương trình kết thúc!",
      date: "2025-09-05",
      url: "/news/september-promotion",
    },
    {
      id: 6,
      title: "Công Thức Nấu Ăn Với Bếp Từ",
      image: "https://rinnai-rongviet.com.vn/files/news/rj-554s-sv-bep-gas-nhap-khau-tu-nhat-ban-2p6gzyy1.jpg",
      summary: "Khám phá các công thức nấu ăn ngon miệng, dễ làm với bếp từ hiện đại.",
      content:
        "Bếp từ không chỉ tiện lợi mà còn giúp bạn chế biến những món ăn ngon miệng một cách nhanh chóng. Từ món xào, luộc đến các món hầm phức tạp, bếp từ với khả năng kiểm soát nhiệt độ chính xác sẽ là trợ thủ đắc lực. Hãy thử công thức bò xào hành tây hoặc súp bí đỏ với bếp từ của Kitchen Pro. Các công thức này không chỉ dễ làm mà còn giữ được hương vị tươi ngon của nguyên liệu.",
      date: "2025-09-06",
      url: "/news/induction-cooking-recipes",
    },
    {
      id: 7,
      title: "Bí Quyết Sử Dụng Bếp Từ Tiết Kiệm Điện",
      image: "https://rinnai-rongviet.com.vn/files/news/rj-554s-sv-bep-gas-nhap-khau-tu-nhat-ban-2p6gzyy1.jpg",
      summary: "Học cách sử dụng bếp từ hiệu quả để tiết kiệm điện năng và bảo vệ môi trường.",
      content:
        "Sử dụng bếp từ đúng cách không chỉ giúp tiết kiệm điện mà còn kéo dài tuổi thọ thiết bị. Hãy chọn nồi chảo có đáy phẳng và kích thước phù hợp với vùng nấu để tối ưu hóa hiệu suất. Tắt bếp trước khi hoàn thành món ăn để tận dụng nhiệt dư, và sử dụng các chế độ nấu tự động của bếp từ Kitchen Pro để giảm tiêu thụ năng lượng. Thực hiện những mẹo này sẽ giúp bạn tiết kiệm đáng kể chi phí điện hàng tháng!",
      date: "2025-09-07",
      url: "/news/induction-energy-saving",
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

  const handleOpenModal = (article) => {
    setSelectedArticle(article)
    setOpenModal(true)
  }

  const handleCloseModal = () => {
    setOpenModal(false)
    setSelectedArticle(null)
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
                bgcolor: palette.primary.light,
                color: palette.primary.main,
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
                  bgcolor: palette.primary.main,
                  borderRadius: "2px",
                },
              }}
            >
              Tin Tức Từ Kitchen Pro
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: palette.text.secondary,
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
                  <Search sx={{ color: palette.text.secondary, mr: 1, fontSize: { xs: 20, md: 24 } }} />
                ),
              }}
              aria-label="Search news articles"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  bgcolor: palette.background.paper,
                },
              }}
            />
          </Box>

          {/* News Grid */}
          {currentItems.length > 0 ? (
            <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
              {currentItems.map((news) => (
                <Grid size={{ xs: 6, sm: 6, md: 4 }} key={news.id}>
                  <Card
                    sx={{
                      height: "100%",
                      cursor: "pointer",
                      border: `2px solid ${palette.primary.light}`,
                      "&:hover": {
                        transform: "translateY(-4px)",
                        border: `2px solid ${palette.primary.main}`,
                        boxShadow: "0 12px 32px rgba(225, 29, 72, 0.15)",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        height: { xs: 120, sm: 160, md: 180, lg: 200 }, // Adjusted xs height for narrower columns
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
                            color: "white",
                            mb: 0.5,
                            fontSize: { xs: "0.8rem", sm: "1rem", md: "1.1rem", lg: "1.25rem" }, // Adjusted xs font size
                          }}
                        >
                          {news.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          sx={{
                            opacity: 0.9,
                            color: "white",
                            fontSize: { xs: "0.65rem", sm: "0.75rem", md: "0.8rem" }, // Adjusted xs font size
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

                    <CardContent sx={{ p: { xs: 1.5, sm: 2.5, md: 3 } }}>
                      <Typography
                        variant="body2"
                        sx={{
                          color: palette.text.secondary,
                          lineHeight: 1.6,
                          textAlign: "center",
                          mb: 2,
                          fontSize: { xs: "0.75rem", sm: "0.85rem", md: "0.9rem" }, // Adjusted xs font size
                        }}
                      >
                        {news.summary}
                      </Typography>
                      <Button
                        variant="contained"
                        sx={{
                          bgcolor: palette.primary.main,
                          color: "white",
                          "&:hover": { bgcolor: palette.primary.dark },
                          width: "100%",
                          fontSize: { xs: "0.75rem", md: "0.9rem" }, // Adjusted xs font size
                        }}
                        onClick={() => handleOpenModal(news)}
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
                color: palette.text.secondary,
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

          {/* Modal for Article Details */}
          <Modal
            open={openModal}
            onClose={handleCloseModal}
            aria-labelledby="news-detail-modal-title"
            aria-describedby="news-detail-modal-description"
          >
            <Card
              sx={{
                maxWidth: { xs: "90%", sm: 600 },
                maxHeight: "90vh",
                overflowY: "auto",
                mx: "auto",
                my: { xs: 2, sm: 4 },
                p: { xs: 2, sm: 3, md: 4 },
                bgcolor: palette.background.paper,
                borderRadius: "16px",
                border: `2px solid ${palette.primary.light}`,
                "&:hover": {
                  border: `2px solid ${palette.primary.main}`,
                },
                position: "relative", // For absolute positioning of close button
              }}
            >
              <Button
                onClick={handleCloseModal}
                sx={{
                  position: "absolute",
                  top: { xs: 8, sm: 12 },
                  right: { xs: 8, sm: 12 },
                  minWidth: 0,
                  width: { xs: 32, sm: 40 },
                  height: { xs: 32, sm: 40 },
                  borderRadius: "50%",
                  bgcolor: palette.primary.main,
                  color: "white",
                  "&:hover": {
                    bgcolor: palette.primary.dark,
                    transform: "translateY(-2px)",
                    boxShadow: `0 6px 16px rgba(${parseInt(palette.primary.main.slice(1, 3), 16), parseInt(palette.primary.main.slice(3, 5), 16), parseInt(palette.primary.main.slice(5, 7), 16)}, 0.2)`,
                  },
                  zIndex: 2,
                }}
                aria-label="Close article details"
              >
                <Close sx={{ fontSize: { xs: 20, sm: 24 } }} />
              </Button>
              {selectedArticle && (
                <>
                  <Box
                    sx={{
                      height: { xs: 160, sm: 200, md: 300 },
                      backgroundImage: `url(${selectedArticle.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      borderRadius: "12px",
                      position: "relative",
                      mb: 3,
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
                        variant="h4"
                        id="news-detail-modal-title"
                        sx={{
                          fontWeight: "bold",
                          mb: 1,
                          fontSize: { xs: "1.1rem", sm: "1.5rem", md: "1.75rem" },
                        }}
                      >
                        {selectedArticle.title}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          opacity: 0.9,
                          fontSize: { xs: "0.7rem", sm: "0.75rem", md: "0.8rem" },
                        }}
                      >
                        {new Date(selectedArticle.date).toLocaleDateString("vi-VN", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        })}
                      </Typography>
                    </Box>
                  </Box>

                  <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Typography
                      variant="body1"
                      id="news-detail-modal-description"
                      sx={{
                        color: palette.text.primary,
                        lineHeight: 1.8,
                        mb: 3,
                        fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
                      }}
                    >
                      {selectedArticle.content}
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<Close />}
                      sx={{
                        bgcolor: palette.primary.main,
                        color: "white",
                        "&:hover": { bgcolor: palette.primary.dark },
                        width: { xs: "100%", sm: "auto" },
                        fontSize: { xs: "0.8rem", md: "0.9rem" },
                        px: { xs: 3, md: 4 },
                        py: { xs: 1, md: 1.5 },
                      }}
                      onClick={handleCloseModal}
                      aria-label="Close article details"
                    >
                      Đóng
                    </Button>
                  </CardContent>
                </>
              )}
            </Card>
          </Modal>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

export default NewsPage