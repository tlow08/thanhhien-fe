"use client"

import { useState } from "react"
import { Box, Typography, Card, CardContent, IconButton } from "@mui/material"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"

const ProductCategoriesSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const categories = [
    {
      id: 1,
      name: "Bếp Gas",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWdReKOc_UWpSGHBvLP5eeaIq3NoN3xpXtdA&s",
      productCount: "120+ sản phẩm",
      description: "Bếp gas chất lượng cao, tiết kiệm gas",
    },
    {
      id: 2,
      name: "Bếp Từ",
      image: "https://cdnv2.tgdd.vn/mwg-static/common/News/1342675/bep-tu-doi-lap-am-rapido-ri-40skd-1-638761668664864707.jpg",
      productCount: "85+ sản phẩm",
      description: "Công nghệ hiện đại, an toàn tuyệt đối",
    },
    {
      id: 3,
      name: "Bếp Điện",
      image: "https://product.hstatic.net/200000574527/product/bep-dien-tu-hare-hr-ic22t6-1_157f1752481a4352940f08f66181db3a.png",
      productCount: "65+ sản phẩm",
      description: "Đa dạng mẫu mã, giá cả phải chăng",
    },
    {
      id: 4,
      name: "Phụ Kiện Bếp",
      image: "https://beproyal.com/wp-content/uploads/2021/11/phu-kien-tu-bep-eurogold-1.jpg",
      productCount: "200+ sản phẩm",
      description: "Hoàn thiện không gian bếp của bạn",
    },
    {
      id: 5,
      name: "Chảo & Nồi",
      image: "https://goldsun.vn/pic/ProductItem/bo-noi-da_637124315055540982.png",
      productCount: "150+ sản phẩm",
      description: "Chất liệu cao cấp, bền đẹp",
    },
    {
      id: 6,
      name: "Dao & Thớt",
      image: "https://garis.vn/uploaded/2023/02/mau-gia-de-dao-thot-bang-nhua.jpeg",
      productCount: "90+ sản phẩm",
      description: "Sắc bén, an toàn khi sử dụng",
    },
  ]

  const itemsPerView = 4
  const maxIndex = Math.max(0, categories.length - itemsPerView)

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  return (
    <Box sx={{ bgcolor: "white", py: 4 }}>
      <Box sx={{ maxWidth: "1200px", mx: "auto", px: 2 }}>
        {/* Section Header */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              color: "#dc2626",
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
                bgcolor: "#dc2626",
              },
            }}
          >
            Danh Mục Sản Phẩm
          </Typography>
          <Typography variant="body1" sx={{ color: "gray.600", mt: 2 }}>
            Khám phá bộ sưu tập đa dạng các sản phẩm bếp chất lượng cao
          </Typography>
        </Box>

        {/* Slider Container */}
        <Box sx={{ position: "relative" }}>
          {/* Navigation Buttons */}
          <IconButton
            onClick={prevSlide}
            disabled={currentIndex === 0}
            sx={{
              position: "absolute",
              left: -20,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
              bgcolor: "#dc2626",
              color: "white",
              width: 40,
              height: 40,
              "&:hover": { bgcolor: "#b91c1c" },
              "&:disabled": { bgcolor: "gray.300", color: "gray.500" },
            }}
          >
            <ChevronLeft />
          </IconButton>

          <IconButton
            onClick={nextSlide}
            disabled={currentIndex === maxIndex}
            sx={{
              position: "absolute",
              right: -20,
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
              bgcolor: "#dc2626",
              color: "white",
              width: 40,
              height: 40,
              "&:hover": { bgcolor: "#b91c1c" },
              "&:disabled": { bgcolor: "gray.300", color: "gray.500" },
            }}
          >
            <ChevronRight />
          </IconButton>

          {/* Categories Grid */}
          <Box sx={{ overflow: "hidden" }}>
            <Box
              sx={{
                display: "flex",
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                transition: "transform 0.3s ease-in-out",
                gap: 2,
              }}
            >
              {categories.map((category) => (
                <Box
                  key={category.id}
                  sx={{
                    minWidth: `calc(${100 / itemsPerView}% - 12px)`,
                    flexShrink: 0,
                  }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      border: "2px solid transparent",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 12px 24px rgba(220, 38, 38, 0.15)",
                        border: "2px solid #dc2626",
                      },
                    }}
                  >
                    <Box
                      sx={{
                        height: 200,
                        backgroundImage: `url(${category.image})`,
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
                          bottom: 16,
                          left: 16,
                          right: 16,
                          zIndex: 1,
                          color: "white",
                        }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 0.5 }}>
                          {category.name}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.9 }}>
                          {category.productCount}
                        </Typography>
                      </Box>
                    </Box>

                    <CardContent sx={{ p: 3 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "gray.600",
                          lineHeight: 1.6,
                          textAlign: "center",
                        }}
                      >
                        {category.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Mobile Responsive Grid */}
          <Box sx={{ display: { xs: "grid", md: "none" }, gridTemplateColumns: "repeat(2, 1fr)", gap: 2, mt: 2 }}>
            {categories.map((category) => (
              <Card
                key={category.id}
                sx={{
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                    boxShadow: "0 8px 16px rgba(220, 38, 38, 0.15)",
                  },
                }}
              >
                <Box
                  sx={{
                    height: 120,
                    backgroundImage: `url(${category.image})`,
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
                      background: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.8) 100%)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 8,
                      left: 8,
                      right: 8,
                      zIndex: 1,
                      color: "white",
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: "bold", fontSize: "0.8rem" }}>
                      {category.name}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.9, fontSize: "0.7rem" }}>
                      {category.productCount}
                    </Typography>
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default ProductCategoriesSlider
