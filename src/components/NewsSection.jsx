"use client"

import React, { useState } from "react"
import { Box, Typography, Card, CardContent, IconButton, Button } from "@mui/material"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"

const NewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const newsItems = [
    {
      id: 1,
      title: "Cập Nhật Công Nghệ Bếp Mới Nhất 2025",
      image: "https://afamilycdn.com/zoom/480_300/150157425591193600/2025/5/21/avatar1747804314170-1747804314313947338233-0-45-315-549-crop-174780433143538779809.png",
      summary: "Khám phá những cải tiến mới nhất trong công nghệ bếp hiện đại, tiết kiệm năng lượng và an toàn.",
      date: "01/09/2025",
      url: "/news/technology-update-2025",
    },
    {
      id: 2,
      title: "Mẹo Chọn Bếp Phù Hợp Cho Gia Đình",
      image: "https://bizweb.dktcdn.net/100/427/122/articles/bep-tu-don-1619-kalpen-6.jpg?v=1697104886827",
      summary: "Hướng dẫn chi tiết giúp bạn chọn loại bếp phù hợp với nhu cầu và không gian bếp.",
      date: "02/09/2025",
      url: "/news/choose-kitchen-appliance",
    },
    {
      id: 3,
      title: "Xu Hướng Thiết Kế Nhà Bếp 2025",
      image: "https://tubepdep.studio/wp-content/uploads/2021/07/thi-cong-noi-that-tan-binh.jpg",
      summary: "Những xu hướng thiết kế nhà bếp mới nhất mang lại sự tiện nghi và thẩm mỹ.",
      date: "03/09/2025",
      url: "/news/kitchen-design-trends",
    },
    {
      id: 4,
      title: "Cách Bảo Trì Bếp Gas Hiệu Quả",
      image: "https://german.vn/uploads/images/tin-tuc--577238257.jpg",
      summary: "Học cách bảo trì bếp gas để tăng độ bền và đảm bảo an toàn khi sử dụng.",
      date: "04/09/2025",
      url: "/news/gas-stove-maintenance",
    },
    {
      id: 5,
      title: "Ưu Đãi Đặc Biệt Tháng 9",
      image: "https://cdn-images.vtv.vn/zoom/554_346/2022/10/13/photo-6-1665659384087709281521-crop-16656595627271785369600.jpg",
      summary: "Nhanh tay nhận ưu đãi lên đến 30% cho các sản phẩm bếp trong tháng này!",
      date: "05/09/2025",
      url: "/news/september-promotion",
    },
    {
      id: 6,
      title: "Công Thức Nấu Ăn Với Bếp Từ",
      image: "https://rinnai-rongviet.com.vn/files/news/rj-554s-sv-bep-gas-nhap-khau-tu-nhat-ban-2p6gzyy1.jpg",
      summary: "Khám phá các công thức nấu ăn ngon miệng, dễ làm với bếp từ hiện đại.",
      date: "06/09/2025",
      url: "/news/induction-cooking-recipes",
    },
  ]

  const itemsPerView = 2
  const maxIndex = Math.max(0, newsItems.length - itemsPerView)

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
            Tin Tức Mới Nhất
          </Typography>
          <Typography variant="body1" sx={{ color: "gray.600", mt: 2 }}>
            Cập nhật những tin tức mới nhất về công nghệ bếp và ưu đãi hấp dẫn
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

          {/* News Grid */}
          <Box sx={{ overflow: "hidden" }}>
            <Box
              sx={{
                display: "flex",
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                transition: "transform 0.3s ease-in-out",
                gap: 2,
              }}
            >
              {newsItems.map((news) => (
                <Box
                  key={news.id}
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
                          bottom: 16,
                          left: 16,
                          right: 16,
                          zIndex: 1,
                          color: "white",
                        }}
                      >
                        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 0.5 }}>
                          {news.title}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.9 }}>
                          {news.date}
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
                          mb: 2,
                        }}
                      >
                        {news.summary}
                      </Typography>
                      <Button
                        variant="contained"
                        sx={{
                          bgcolor: "#dc2626",
                          color: "white",
                          "&:hover": { bgcolor: "#b91c1c" },
                          width: "100%",
                        }}
                        href={news.url}
                      >
                        Xem Thêm
                      </Button>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Mobile Responsive Grid */}
          <Box sx={{ display: { xs: "grid", md: "none" }, gridTemplateColumns: "repeat(1, 1fr)", gap: 2, mt: 2 }}>
            {newsItems.map((news) => (
              <Card
                key={news.id}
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
                      {news.title}
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.9, fontSize: "0.7rem" }}>
                      {news.date}
                    </Typography>
                  </Box>
                </Box>
                <CardContent sx={{ p: 2 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "gray.600",
                      lineHeight: 1.6,
                      textAlign: "center",
                      mb: 2,
                    }}
                  >
                    {news.summary}
                  </Typography>
                  <Button
                    variant="contained"
                    sx={{
                      bgcolor: "#dc2626",
                      color: "white",
                      "&:hover": { bgcolor: "#b91c1c" },
                      width: "100%",
                    }}
                    href={news.url}
                  >
                    Xem Thêm
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default NewsSection