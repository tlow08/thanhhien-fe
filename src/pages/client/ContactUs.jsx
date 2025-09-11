import React, { useState } from "react"
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  TextField,
  Divider,
  createTheme,
  ThemeProvider,
  Card,
  CardContent,
  Chip,
  Stack,
} from "@mui/material"
import { styled } from "@mui/material/styles"
import { LocationOn, Phone, Email, AccessTime, Send, SupportAgent } from "@mui/icons-material"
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
      default: "#fafafa",
      paper: "#ffffff",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 800,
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
    h6: {
      fontWeight: 700,
      color: "#1f2937",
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
          padding: "12px 24px",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          fontWeight: 600,
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 6px 16px rgba(225, 29, 72, 0.2)",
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
  },
})

const ContactCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  height: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
  border: `1px solid ${theme.palette.primary.light}`,
  background: "linear-gradient(135deg, #fdf2f8 0%, #ffffff 100%)",
}))

const FormCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(4),
  background: "linear-gradient(135deg, #ffffff 0%, #fef3c7 100%)",
}))

const MapContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  height: "400px",
  borderRadius: "16px",
  overflow: "hidden",
  border: `2px solid ${theme.palette.primary.light}`,
  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  "&:hover": {
    border: `2px solid ${theme.palette.primary.main}`,
    boxShadow: "0 12px 32px rgba(225, 29, 72, 0.15)",
  },
}))

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Add form submission logic here (e.g., API call)
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: { xs: 3, md: 6 } }}>
        <Container maxWidth="lg">
          {/* Header Section */}
          <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
            <Chip
              icon={<SupportAgent />}
              label="Hỗ Trợ 24/7"
              sx={{
                bgcolor: "primary.light",
                color: "primary.main",
                fontWeight: 600,
                mb: 2,
                px: 2,
                py: 1,
              }}
            />
            <Typography
              variant="h4"
              sx={{
                fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.75rem" },
                mb: 2,
              }}
            >
              Liên Hệ Với Kitchen Pro
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "text.secondary",
                maxWidth: "600px",
                mx: "auto",
                fontSize: { xs: "0.9rem", md: "1rem" },
              }}
            >
              Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn. Hãy liên hệ với chúng tôi để được tư vấn tốt nhất.
            </Typography>
          </Box>

          <Box sx={{ width: "100%" }}>
            <Grid container spacing={4}>
              {/* Contact Information Cards */}
              <Grid size={{ xs: 12 }}>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <ContactCard>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: "50%",
                          bgcolor: "primary.light",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 3,
                        }}
                      >
                        <LocationOn sx={{ color: "primary.main", fontSize: 30 }} />
                      </Box>
                      <Typography variant="h6" sx={{ mb: 1 }}>
                        Địa Chỉ
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        123 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh, Việt Nam
                      </Typography>
                    </ContactCard>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <ContactCard>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: "50%",
                          bgcolor: "primary.light",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 3,
                        }}
                      >
                        <Phone sx={{ color: "primary.main", fontSize: 30 }} />
                      </Box>
                      <Typography variant="h6" sx={{ mb: 1 }}>
                        Điện Thoại
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        (+84) 123 456 789
                      </Typography>
                    </ContactCard>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <ContactCard>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: "50%",
                          bgcolor: "primary.light",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 3,
                        }}
                      >
                        <Email sx={{ color: "primary.main", fontSize: 30 }} />
                      </Box>
                      <Typography variant="h6" sx={{ mb: 1 }}>
                        Email
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        support@kitchenpro.vn
                      </Typography>
                    </ContactCard>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <ContactCard>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: "50%",
                          bgcolor: "primary.light",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          mb: 3,
                        }}
                      >
                        <AccessTime sx={{ color: "primary.main", fontSize: 30 }} />
                      </Box>
                      <Typography variant="h6" sx={{ mb: 1 }}>
                        Giờ Làm Việc
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        Thứ 2 - Thứ 7: 8:00 - 18:00
                      </Typography>
                    </ContactCard>
                  </Grid>
                </Grid>
              </Grid>

              {/* Map Section */}
              <Grid size={{ xs: 12 }}>
                <Box sx={{ mb: 1 }}>
                  <Typography variant="h6" sx={{ mb: 2, display: "flex", alignItems: "center" }}>
                    <LocationOn sx={{ color: "primary.main", mr: 1 }} />
                    Tìm Chúng Tôi Trên Bản Đồ
                  </Typography>
                </Box>
                <MapContainer>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.630113314763!2d106.69832931474902!3d10.762622992329772!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f38d03a0b57%3A0x5c9d1168db6e07e5!2sLe%20Loi%2C%20District%201%2C%20Ho%20Chi%20Minh%2C%20Vietnam!5e0!3m2!1sen!2s!4v1696961234567!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </MapContainer>
              </Grid>

              {/* Contact Form and Additional Info */}
              <Grid size={{ xs: 12, md: 8 }}>
                <FormCard>
                  <Typography variant="h6" sx={{ mb: 3, display: "flex", alignItems: "center" }}>
                    <Send sx={{ color: "primary.main", mr: 1 }} />
                    Gửi Tin Nhắn Cho Chúng Tôi
                  </Typography>
                  <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          label="Họ và Tên"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          fullWidth
                          size="medium"
                          required
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          label="Email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          fullWidth
                          size="medium"
                          required
                        />
                      </Grid>
                    </Grid>
                    <TextField
                      label="Số Điện Thoại"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      fullWidth
                      size="medium"
                    />
                    <TextField
                      label="Tin Nhắn"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      fullWidth
                      size="medium"
                      multiline
                      rows={5}
                      required
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      sx={{
                        bgcolor: "primary.main",
                        "&:hover": { bgcolor: "primary.dark" },
                        py: 1.5,
                        fontSize: "1rem",
                        alignSelf: "flex-start",
                      }}
                    >
                      Gửi Tin Nhắn
                    </Button>
                  </Box>
                </FormCard>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Card sx={{ p: 3, height: "100%", bgcolor: "primary.light" }}>
                  <Typography variant="h6" sx={{ mb: 2, color: "primary.dark" }}>
                    Thông Tin Bổ Sung
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: "primary.dark", mb: 0.5 }}>
                        Dịch Vụ Hỗ Trợ
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        Tư vấn sản phẩm, bảo hành, sửa chữa và lắp đặt thiết bị nhà bếp
                      </Typography>
                    </Box>
                    <Divider />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: "primary.dark", mb: 0.5 }}>
                        Phản Hồi Nhanh
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        Chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc
                      </Typography>
                    </Box>
                    <Divider />
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: "primary.dark", mb: 0.5 }}>
                        Đội Ngũ Chuyên Nghiệp
                      </Typography>
                      <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        Đội ngũ kỹ thuật viên giàu kinh nghiệm sẵn sàng hỗ trợ bạn
                      </Typography>
                    </Box>
                  </Stack>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
      <LocationsSection />
    </ThemeProvider>
  )
}

export default ContactUs