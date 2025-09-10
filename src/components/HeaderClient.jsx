"use client"
import { useState } from "react"
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Badge,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  createTheme,
  ThemeProvider,
  TextField,
  InputAdornment,
  Divider,
} from "@mui/material"
import {
  Phone,
  Email,
  ShoppingCart,
  Menu as MenuIcon,
  KeyboardArrowDown,
  Close,
  Search,
  AccountCircle,
  LocalShipping,
} from "@mui/icons-material"

const kitchenTheme = createTheme({
  palette: {
    primary: {
      main: "#dc2626", // Professional red-600
      dark: "#991b1b", // Deep red-800
      light: "#fef2f2", // Very light red-50
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#374151", // Professional gray-700
      dark: "#1f2937", // Dark gray-800
      light: "#f9fafb", // Light gray-50
    },
    text: {
      primary: "#111827", // Very dark gray-900
      secondary: "#6b7280", // Medium gray-500
    },
    background: {
      default: "#ffffff",
      paper: "#fefefe",
    },
    error: {
      main: "#dc2626",
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 700,
      fontSize: "1.5rem",
      color: "#dc2626",
      letterSpacing: "-0.025em",
    },
    body2: {
      fontSize: "0.875rem",
      fontWeight: 500,
    },
    button: {
      fontWeight: 600,
      letterSpacing: "0.025em",
      textTransform: "none",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "8px",
          padding: "10px 20px",
          transition: "all 0.2s ease-in-out",
          fontWeight: 600,
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(220, 38, 38, 0.2)",
          },
        },
        contained: {
          backgroundColor: "#dc2626",
          color: "#ffffff",
          "&:hover": {
            backgroundColor: "#b91c1c",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: "8px",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            backgroundColor: "rgba(220, 38, 38, 0.08)",
            transform: "translateY(-1px)",
          },
        },
      },
    },
  },
})

const HeaderClient = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productsAnchorEl, setProductsAnchorEl] = useState(null)
  const [cartCount] = useState(3)
  const [searchQuery, setSearchQuery] = useState("")

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"))

  const navigationItems = [
    { label: "Trang chủ", href: "/" },
    { label: "Sản phẩm", href: "/shop", hasDropdown: true },
    { label: "Về chúng tôi", href: "/aboutUs" },
    { label: "Tin tức", href: "/news" },
    { label: "Liên hệ", href: "/contactUs" },
  ]

  const productCategories = ["Bếp gas", "Bếp từ", "Bếp điện", "Lò nướng", "Máy hút mùi", "Phụ kiện bếp"]

  const handleProductsClick = (event) => {
    setProductsAnchorEl(event.currentTarget)
  }

  const handleProductsClose = () => {
    setProductsAnchorEl(null)
  }

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value)
  }

  return (
    <ThemeProvider theme={kitchenTheme}>
      <Box
        sx={{
          background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
          color: "white",
          py: 1.5,
          position: "relative",
          boxShadow: "0 2px 4px rgba(220, 38, 38, 0.1)",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexDirection: { xs: "column", sm: "row" },
              gap: { xs: 1, sm: 0 },
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: { xs: 2, sm: 4 },
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  px: 3,
                  py: 1,
                  borderRadius: "6px",
                  bgcolor: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <Phone sx={{ fontSize: 18 }} />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  Hotline: 1900-1234
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  px: 3,
                  py: 1,
                  borderRadius: "6px",
                  bgcolor: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <Email sx={{ fontSize: 18 }} />
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  info@kitchenpro.vn
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                display: { xs: "block", sm: "block" },
                px: 3,
                py: 1,
                borderRadius: "6px",
                bgcolor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: 600, textAlign: "center" }}>
                🚚 Miễn phí vận chuyển toàn quốc
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      <AppBar
        position="static"
        sx={{
          bgcolor: "#ffffff",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          borderBottom: "1px solid rgba(220, 38, 38, 0.1)",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            sx={{
              justifyContent: "space-between",
              py: 2,
              gap: { xs: 1, md: 3 },
              flexDirection: { xs: "column", md: "row" }, // Stack vertically on mobile
              alignItems: { xs: "center", md: "center" }, // Center items on mobile
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: { xs: 1, md: 0 } }}>
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "8px",
                  background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(220, 38, 38, 0.25)",
                }}
              >
                <Typography sx={{ color: "white", fontWeight: 800, fontSize: "1.3rem" }}>K</Typography>
              </Box>
              <Typography
                variant="h6"
                component="h1"
                sx={{
                  fontSize: { xs: "1.3rem", sm: "1.5rem" },
                  flexShrink: 0,
                  color: "#dc2626",
                  fontWeight: 700,
                }}
              >
                Kitchen Pro
              </Typography>
            </Box>

            {!isMobile && (
              <Box sx={{ flex: 1, maxWidth: 500, mx: 3 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Tìm kiếm sản phẩm..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: "primary.main" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "8px",
                      bgcolor: "#f9fafb",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        bgcolor: "#f3f4f6",
                        "& fieldset": {
                          borderColor: "primary.main",
                        },
                      },
                      "&.Mui-focused": {
                        bgcolor: "white",
                        boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.1)",
                        "& fieldset": {
                          borderColor: "primary.main",
                          borderWidth: "2px",
                        },
                      },
                    },
                  }}
                />
              </Box>
            )}

            {!isMobile && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mx: 2,
                }}
              >
                {navigationItems.map((item) => (
                  <Box key={item.label}>
                    {item.hasDropdown ? (
                      <>
                        <Button
                          onClick={handleProductsClick}
                          endIcon={<KeyboardArrowDown />}
                          sx={{
                            color: "text.primary",
                            fontWeight: 600,
                            px: 2,
                            py: 1.5,
                            borderRadius: "8px",
                            "&:hover": {
                              bgcolor: "rgba(220, 38, 38, 0.08)",
                              color: "primary.main",
                            },
                          }}
                        >
                          {item.label}
                        </Button>
                        <Menu
                          anchorEl={productsAnchorEl}
                          open={Boolean(productsAnchorEl)}
                          onClose={handleProductsClose}
                          sx={{ mt: 1 }}
                          PaperProps={{
                            sx: {
                              borderRadius: "12px",
                              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                              border: "1px solid rgba(220, 38, 38, 0.1)",
                              bgcolor: "white",
                            },
                          }}
                        >
                          {productCategories.map((category) => (
                            <MenuItem
                              key={category}
                              onClick={handleProductsClose}
                              sx={{
                                minWidth: 200,
                                py: 1.5,
                                px: 2,
                                borderRadius: "6px",
                                mx: 1,
                                my: 0.5,
                                fontWeight: 500,
                                "&:hover": {
                                  bgcolor: "rgba(220, 38, 38, 0.08)",
                                  color: "primary.main",
                                },
                              }}
                            >
                              {category}
                            </MenuItem>
                          ))}
                        </Menu>
                      </>
                    ) : (
                      <Button
                        href={item.href}
                        sx={{
                          color: "text.primary",
                          fontWeight: 600,
                          px: 2,
                          py: 1.5,
                          borderRadius: "8px",
                          "&:hover": {
                            bgcolor: "rgba(220, 38, 38, 0.08)",
                            color: "primary.main",
                          },
                        }}
                      >
                        {item.label}
                      </Button>
                    )}
                  </Box>
                ))}
              </Box>
            )}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexShrink: 0,
              }}
            >
              <IconButton
                sx={{
                  color: "text.primary",
                  p: 1.5,
                  "&:hover": {
                    bgcolor: "rgba(220, 38, 38, 0.08)",
                    color: "primary.main",
                  },
                }}
                title="Tài khoản"
                size={isSmallScreen ? "small" : "medium"}
              >
                <AccountCircle />
              </IconButton>

              <IconButton
                sx={{
                  color: "text.primary",
                  p: 1.5,
                  "&:hover": {
                    bgcolor: "rgba(55, 65, 81, 0.08)",
                    color: "secondary.main",
                  },
                }}
                title="Tra cứu đơn hàng"
                size={isSmallScreen ? "small" : "medium"}
              >
                <LocalShipping />
              </IconButton>

              <IconButton
                sx={{
                  color: "text.primary",
                  p: 1.5,
                  position: "relative",
                  "&:hover": {
                    bgcolor: "rgba(220, 38, 38, 0.08)",
                    color: "primary.main",
                  },
                }}
                size={isSmallScreen ? "small" : "medium"}
              >
                <Badge
                  badgeContent={cartCount}
                  sx={{
                    "& .MuiBadge-badge": {
                      fontSize: "0.75rem",
                      height: "20px",
                      minWidth: "20px",
                      fontWeight: 700,
                      backgroundColor: "#dc2626",
                      color: "white",
                      boxShadow: "0 2px 4px rgba(220, 38, 38, 0.3)",
                    },
                  }}
                >
                  <ShoppingCart />
                </Badge>
              </IconButton>

              {isMobile && (
                <IconButton
                  onClick={handleMobileMenuToggle}
                  sx={{
                    color: "text.primary",
                    p: 1.5,
                    ml: 1,
                    "&:hover": {
                      bgcolor: "rgba(220, 38, 38, 0.08)",
                      color: "primary.main",
                    },
                  }}
                  size={isSmallScreen ? "small" : "medium"}
                >
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={handleMobileMenuToggle}
        PaperProps={{
          sx: {
            width: { xs: "100%", sm: 320 },
            background: "white",
          },
        }}
      >
        <Box sx={{ pt: 2, height: "100%", display: "flex", flexDirection: "column" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px: 3,
              pb: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "6px",
                  background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography sx={{ color: "white", fontWeight: 800, fontSize: "1rem" }}>K</Typography>
              </Box>
              <Typography
                variant="h6"
                sx={{
                  color: "#dc2626",
                  fontWeight: 700,
                }}
              >
                Menu
              </Typography>
            </Box>
            <IconButton
              onClick={handleMobileMenuToggle}
              sx={{
                "&:hover": {
                  bgcolor: "rgba(220, 38, 38, 0.08)",
                  color: "primary.main",
                },
              }}
            >
              <Close />
            </IconButton>
          </Box>

          <Divider sx={{ mx: 2, bgcolor: "rgba(220, 38, 38, 0.1)" }} />

          <Box sx={{ px: 3, py: 3 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchQuery}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: "primary.main" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  bgcolor: "#f9fafb",
                  transition: "all 0.2s ease",
                  "&:hover": {
                    bgcolor: "#f3f4f6",
                    "& fieldset": {
                      borderColor: "primary.main",
                    },
                  },
                  "&.Mui-focused": {
                    bgcolor: "white",
                    boxShadow: "0 0 0 3px rgba(220, 38, 38, 0.1)",
                    "& fieldset": {
                      borderColor: "primary.main",
                      borderWidth: "2px",
                    },
                  },
                },
              }}
            />
          </Box>

          <List sx={{ flexGrow: 1, px: 2 }}>
            {navigationItems.map((item, index) => (
              <ListItem key={item.label} sx={{ px: 0, mb: 1 }}>
                <Button
                  fullWidth
                  href={item.href}
                  onClick={handleMobileMenuToggle}
                  sx={{
                    justifyContent: "flex-start",
                    color: "text.primary",
                    fontWeight: 600,
                    py: 2,
                    px: 3,
                    borderRadius: "16px",
                    bgcolor: index % 2 === 0 ? "rgba(220, 38, 38, 0.02)" : "transparent",
                    "&:hover": {
                      bgcolor: "rgba(220, 38, 38, 0.08)",
                      color: "primary.main",
                    },
                    transition: "all 0.3s ease",
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontWeight: 600,
                      fontSize: "1.1rem",
                    }}
                  />
                </Button>
              </ListItem>
            ))}
          </List>

          <Box
            sx={{
              p: 3,
              background: "rgba(220, 38, 38, 0.02)",
              borderTop: "1px solid rgba(220, 38, 38, 0.1)",
            }}
          >
            <Typography variant="body1" sx={{ fontWeight: 700, mb: 2, color: "primary.main" }}>
              Hỗ trợ khách hàng
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 2,
                p: 2,
                borderRadius: "8px",
                bgcolor: "white",
                boxShadow: "0 2px 4px rgba(220, 38, 38, 0.1)",
                border: "1px solid rgba(220, 38, 38, 0.1)",
              }}
            >
              <Phone sx={{ fontSize: 20, color: "primary.main" }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                1900-1234
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 2,
                borderRadius: "8px",
                bgcolor: "white",
                boxShadow: "0 2px 4px rgba(220, 38, 38, 0.1)",
                border: "1px solid rgba(220, 38, 38, 0.1)",
              }}
            >
              <Email sx={{ fontSize: 20, color: "primary.main" }} />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                info@kitchenpro.vn
              </Typography>
            </Box>
          </Box>
        </Box>
      </Drawer>
    </ThemeProvider>
  )
}

export default HeaderClient