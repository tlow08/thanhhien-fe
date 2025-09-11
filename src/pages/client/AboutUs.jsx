import React from "react"
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  CardMedia,
  Divider,
  createTheme,
  ThemeProvider,
} from "@mui/material"
import { styled } from "@mui/material/styles"
import { ArrowForward } from "@mui/icons-material"
import LocationsSection from "../../components/LocationsSection"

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
  },
})

const Section = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  padding: theme.spacing(3),
  borderRadius: "16px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  textAlign: "center",
  ...theme.applyStyles("dark", {
    backgroundColor: "#1A2027",
  }),
}))

const AboutUs = () => {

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
                borderRadius: "2px",
              },
            }}
          >
            Về Chúng Tôi
          </Typography>

          <Box sx={{ width: "100%" }}>
            <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
              {/* Hero Section */}
              <Grid size={{ xs: 12 }}>
                <Section>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "1.5rem", md: "2rem" },
                      color: "text.primary",
                      mb: 2,
                    }}
                  >
                    Chào mừng đến với cửa hàng thiết bị bếp của bạn
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "text.secondary",
                      fontSize: { xs: "0.9rem", md: "1rem" },
                      maxWidth: "800px",
                      mx: "auto",
                      mb: 3,
                    }}
                  >
                    Chúng tôi tự hào là nhà cung cấp hàng đầu các thiết bị bếp chất lượng cao, đặc biệt là các dòng bếp gas và bếp từ hiện đại. Với sứ mệnh mang đến sự tiện nghi và an toàn cho mọi căn bếp, chúng tôi cam kết cung cấp sản phẩm bền bỉ, tiết kiệm năng lượng và thiết kế tinh tế.
                  </Typography>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForward />}
                    sx={{
                      bgcolor: "primary.main",
                      "&:hover": { bgcolor: "primary.dark" },
                      borderRadius: "8px",
                      py: 1,
                      fontSize: { xs: "0.8rem", md: "0.9rem" },
                    }}
                    href="/shop"
                  >
                    Khám Phá Sản Phẩm
                  </Button>
                </Section>
              </Grid>

              {/* Our Story Section */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Section>
                  <CardMedia
                    component="img"
                    image="https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733"
                    alt="Kitchen Stove"
                    sx={{
                      width: "100%",
                      height: { xs: 180, md: 220 },
                      objectFit: "cover",
                      borderRadius: "12px",
                      mb: 2,
                    }}
                  />
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: "1.2rem", md: "1.5rem" },
                      color: "text.primary",
                      mb: 1,
                    }}
                  >
                    Câu Chuyện Của Chúng Tôi
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      fontSize: { xs: "0.85rem", md: "0.9rem" },
                    }}
                  >
                    Thành lập từ năm 2015, chúng tôi bắt đầu với niềm đam mê mang đến những giải pháp nấu nướng tốt nhất cho mọi gia đình. Từ những chiếc bếp gas truyền thống đến bếp từ thông minh, mỗi sản phẩm đều được chọn lọc kỹ lưỡng để đảm bảo chất lượng và hiệu suất.
                  </Typography>
                </Section>
              </Grid>

              {/* Our Mission Section */}
              <Grid size={{ xs: 12, md: 6 }}>
                <Section>
                  <CardMedia
                    component="img"
                    image="https://bizweb.dktcdn.net/thumb/1024x1024/100/448/192/products/nk3c05msf-3-1.png?v=1755076855733"
                    alt="Modern Kitchen"
                    sx={{
                      width: "100%",
                      height: { xs: 180, md: 220 },
                      objectFit: "cover",
                      borderRadius: "12px",
                      mb: 2,
                    }}
                  />
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: "1.2rem", md: "1.5rem" },
                      color: "text.primary",
                      mb: 1,
                    }}
                  >
                    Sứ Mệnh Của Chúng Tôi
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      fontSize: { xs: "0.85rem", md: "0.9rem" },
                    }}
                  >
                    Chúng tôi hướng tới việc biến mỗi căn bếp thành trái tim của ngôi nhà, nơi mọi người có thể tạo ra những bữa ăn ngon và gắn kết yêu thương. Sản phẩm của chúng tôi không chỉ là thiết bị, mà còn là nguồn cảm hứng cho ẩm thực gia đình.
                  </Typography>
                </Section>
              </Grid>

              {/* Our Values Section */}
              <Grid size={{ xs: 12 }}>
                <Section>
                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: "1.2rem", md: "1.5rem" },
                      color: "text.primary",
                      mb: 3,
                    }}
                  >
                    Giá Trị Cốt Lõi
                  </Typography>
                  <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
                    {[
                      {
                        title: "Chất Lượng",
                        description: "Cam kết mang đến các sản phẩm bếp bền bỉ, an toàn và hiệu quả.",
                      },
                      {
                        title: "Đổi Mới",
                        description: "Luôn cập nhật công nghệ mới để nâng cao trải nghiệm nấu nướng.",
                      },
                      {
                        title: "Khách Hàng",
                        description: "Đặt khách hàng làm trung tâm, đảm bảo sự hài lòng tối đa.",
                      },
                    ].map((value) => (
                      <Grid size={{ xs: 12, sm: 4 }} key={value.title}>
                        <Box
                          sx={{
                            p: 2,
                            borderRadius: "12px",
                            border: `1px solid ${kitchenTheme.palette.primary.light}`,
                            transition: "all 0.3s ease",
                            "&:hover": {
                              border: `1px solid ${kitchenTheme.palette.primary.main}`,
                              boxShadow: "0 4px 12px rgba(225, 29, 72, 0.15)",
                            },
                          }}
                        >
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 600,
                              fontSize: { xs: "1rem", md: "1.1rem" },
                              color: "primary.main",
                              mb: 1,
                            }}
                          >
                            {value.title}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: "text.secondary",
                              fontSize: { xs: "0.8rem", md: "0.875rem" },
                            }}
                          >
                            {value.description}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Section>
              </Grid>

              {/* Call to Action */}
              <Grid size={{ xs: 12 }}>
                <Section sx={{ py: 4 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 700,
                      fontSize: { xs: "1.5rem", md: "2rem" },
                      color: "text.primary",
                      mb: 2,
                    }}
                  >
                    Sẵn Sàng Biến Đổi Căn Bếp Của Bạn
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: "text.secondary",
                      fontSize: { xs: "0.9rem", md: "1rem" },
                      maxWidth: "600px",
                      mx: "auto",
                      mb: 3,
                    }}
                  >
                    Khám phá bộ sưu tập bếp gas, bếp từ và các thiết bị bếp cao cấp của chúng tôi để nâng tầm trải nghiệm nấu nướng của bạn.
                  </Typography>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForward />}
                    sx={{
                      bgcolor: "primary.main",
                      "&:hover": { bgcolor: "primary.dark" },
                      borderRadius: "8px",
                      py: 1.5,
                      fontSize: { xs: "0.9rem", md: "1rem" },
                    }}
                    href="/shop"
                  >
                    Xem Bộ Sưu Tập
                  </Button>
                </Section>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
      <LocationsSection />
    </ThemeProvider>
  )
}

export default AboutUs