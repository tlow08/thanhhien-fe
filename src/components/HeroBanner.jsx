"use client"

import { useState, useEffect } from "react"
import { Box, Card, CardMedia, IconButton, Typography } from "@mui/material"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Main slider images
  const mainSlides = [
    {
      id: 1,
      image: "https://kitchenstore.com.vn/uploads/files/BANNER-WM-COMBO.webp",
      title: "Bếp Gas Chuyên Nghiệp",
      subtitle: "Chất lượng cao - Giá tốt nhất",
    },
    {
      id: 2,
      image: "https://bepvietjsc.vn/wp-content/uploads/2020/11/BANNER2-2-1400x560.jpg",
      title: "Bếp Từ Cao Cấp",
      subtitle: "Công nghệ hiện đại - An toàn tuyệt đối",
    },
    {
      id: 3,
      image: "https://www.sonha.net.vn/media/news/376_3_ly_do_bep_k_nhan_noi.jpg",
      title: "Phụ Kiện Bếp Đầy Đủ",
      subtitle: "Hoàn thiện không gian bếp của bạn",
    },
  ]

  // Side promotional images
  const sideImages = [
    {
      id: 1,
      image: "https://timehome.vn/wp-content/uploads/2022/10/banner-page.webp",
      title: "Giảm giá 30%",
      subtitle: "Bếp gas cao cấp",
    },
    {
      id: 2,
      image: "https://hagaco.vn/wp-content/uploads/2022/08/banner-thiet-bi-nha-bep-2.jpg",
      title: "Miễn phí vận chuyển",
      subtitle: "Đơn hàng từ 2 triệu",
    },
    {
      id: 3,
      image: "https://bizweb.dktcdn.net/100/478/151/products/mayhutmuikaffkfgb109pb.jpg?v=1677294213683",
      title: "Bảo hành 3 năm",
      subtitle: "Tất cả sản phẩm",
    },
  ]

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % mainSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [mainSlides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % mainSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + mainSlides.length) % mainSlides.length)
  }

  return (
    <Box sx={{ bgcolor: "white", py: { xs: 1, md: 2 } }}>
      <Box maxWidth="xl" sx={{ mx: "auto", px: { xs: 1, sm: 2 } }}>
        {/* Desktop Layout */}
        <Box sx={{ display: { xs: "none", md: "flex" }, gap: { xs: 1, md: 2 }, height: { md: "500px", lg: "600px" } }}>
          {/* Main Slider */}
          <Box sx={{ flex: 2, position: "relative", borderRadius: 2, overflow: "hidden" }}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundImage: `url(${mainSlides[currentSlide].image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  // backgroundColor: "rgba(220, 38, 38, 0.6)",
                  zIndex: 1,
                }}
              />

              {/* Content */}
              <Box sx={{ position: "relative", textAlign: "center", color: "white", zIndex: 2, px: { xs: 2, md: 4 } }}>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: "bold",
                    mb: 2,
                    textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                    fontSize: { xs: "1.5rem", sm: "2rem", md: "2.5rem", lg: "3rem" },
                  }}
                >
                  {mainSlides[currentSlide].title}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                    fontSize: { xs: "0.9rem", sm: "1rem", md: "1.25rem" },
                  }}
                >
                  {mainSlides[currentSlide].subtitle}
                </Typography>
              </Box>

              {/* Navigation Arrows */}
              <IconButton
                onClick={prevSlide}
                sx={{
                  position: "absolute",
                  left: { xs: 8, md: 16 },
                  top: "50%",
                  transform: "translateY(-50%)",
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  zIndex: 3,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
                }}
              >
                <ChevronLeft />
              </IconButton>

              <IconButton
                onClick={nextSlide}
                sx={{
                  position: "absolute",
                  right: { xs: 8, md: 16 },
                  top: "50%",
                  transform: "translateY(-50%)",
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  zIndex: 3,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
                }}
              >
                <ChevronRight />
              </IconButton>

              {/* Slide Indicators */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 16,
                  left: "50%",
                  transform: "translateX(-50%)",
                  display: "flex",
                  gap: 1,
                  zIndex: 3,
                }}
              >
                {mainSlides.map((_, index) => (
                  <Box
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    sx={{
                      width: { xs: 10, md: 12 },
                      height: { xs: 10, md: 12 },
                      borderRadius: "50%",
                      bgcolor: currentSlide === index ? "white" : "rgba(255,255,255,0.5)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Box>

          {/* Side Images */}
          <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            {sideImages.map((item) => (
              <Card
                key={item.id}
                sx={{
                  flex: 1,
                  position: "relative",
                  cursor: "pointer",
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "scale(1.02)" },
                }}
              >
                <CardMedia
                  component="img"
                  height="100%"
                  image={item.image}
                  alt={item.title}
                  sx={{ objectFit: "cover" }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    // backgroundColor: "rgba(220, 38, 38, 0.6)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "white",
                    zIndex: 2,
                    p: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      textAlign: "center",
                      mb: 0.5,
                      fontSize: { xs: "0.9rem", md: "1rem" },
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ textAlign: "center", fontSize: { xs: "0.75rem", md: "0.875rem" } }}
                  >
                    {item.subtitle}
                  </Typography>
                </Box>
              </Card>
            ))}
          </Box>
        </Box>

        {/* Mobile Layout */}
        <Box sx={{ display: { xs: "block", md: "none" } }}>
          <Box sx={{ position: "relative", height: { xs: "200px", sm: "250px" }, borderRadius: 2, overflow: "hidden", mb: 2 }}>
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: "100%",
                backgroundImage: `url(${mainSlides[currentSlide].image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  // backgroundColor: "rgba(220, 38, 38, 0.6)",
                  zIndex: 1,
                }}
              />

              <Box sx={{ position: "relative", textAlign: "center", color: "white", zIndex: 2, px: { xs: 2, sm: 3 } }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: "bold",
                    mb: 1,
                    fontSize: { xs: "1.25rem", sm: "1.5rem" },
                    textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                  }}
                >
                  {mainSlides[currentSlide].title}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ fontSize: { xs: "0.875rem", sm: "1rem" }, textShadow: "1px 1px 2px rgba(0,0,0,0.5)" }}
                >
                  {mainSlides[currentSlide].subtitle}
                </Typography>
              </Box>

              {/* Navigation Arrows for Mobile */}
              <IconButton
                onClick={prevSlide}
                sx={{
                  position: "absolute",
                  left: 8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  zIndex: 3,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
                  size: "small",
                }}
              >
                <ChevronLeft fontSize="small" />
              </IconButton>

              <IconButton
                onClick={nextSlide}
                sx={{
                  position: "absolute",
                  right: 8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  bgcolor: "rgba(255,255,255,0.2)",
                  color: "white",
                  zIndex: 3,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.3)" },
                  size: "small",
                }}
              >
                <ChevronRight fontSize="small" />
              </IconButton>

              {/* Slide Indicators for Mobile */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 8,
                  left: "50%",
                  transform: "translateX(-50%)",
                  display: "flex",
                  gap: 0.5,
                  zIndex: 3,
                }}
              >
                {mainSlides.map((_, index) => (
                  <Box
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: currentSlide === index ? "white" : "rgba(255,255,255,0.5)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </Box>
            </Box>
          </Box>

          {/* Mobile Side Images Stack */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {sideImages.map((item) => (
              <Card
                key={item.id}
                sx={{
                  position: "relative",
                  height: { xs: "100px", sm: "120px" },
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "scale(1.02)" },
                }}
              >
                <CardMedia
                  component="img"
                  height="100%"
                  image={item.image}
                  alt={item.title}
                  sx={{ objectFit: "cover" }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    // backgroundColor: "rgba(220, 38, 38, 0.6)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "white",
                    p: { xs: 1, sm: 2 },
                    zIndex: 2,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: "bold",
                      textAlign: "center",
                      fontSize: { xs: "0.75rem", sm: "0.875rem" },
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      textAlign: "center",
                      fontSize: { xs: "0.625rem", sm: "0.75rem" },
                    }}
                  >
                    {item.subtitle}
                  </Typography>
                </Box>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default HeroBanner