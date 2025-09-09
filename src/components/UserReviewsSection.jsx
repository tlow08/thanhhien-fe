"use client"

import React, { useState } from "react"
import { Box, Typography, Card, CardContent, IconButton, Avatar } from "@mui/material"
import { ChevronLeft, ChevronRight } from "@mui/icons-material"

const UserReviewsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const reviews = [
    {
      id: 1,
      name: "Nguyễn Văn An",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 5,
      comment: "Sản phẩm bếp gas rất chất lượng, sử dụng tiết kiệm gas và dễ vệ sinh. Rất hài lòng!",
      date: "01/09/2025",
    },
    {
      id: 2,
      name: "Trần Thị Bình",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 4,
      comment: "Bếp từ hiện đại, an toàn và dễ sử dụng. Tuy nhiên, giá hơi cao so với mong đợi.",
      date: "02/09/2025",
    },
    {
      id: 3,
      name: "Lê Hoàng Cường",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 5,
      comment: "Phụ kiện bếp đa dạng, chất lượng tốt, giúp không gian bếp trở nên tiện nghi hơn.",
      date: "03/09/2025",
    },
    {
      id: 4,
      name: "Phạm Minh Đức",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 4,
      comment: "Bếp điện hoạt động ổn định, thiết kế đẹp, nhưng cần hướng dẫn sử dụng chi tiết hơn.",
      date: "04/09/2025",
    },
    {
      id: 5,
      name: "Hoàng Thị Mai",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 5,
      comment: "Chảo và nồi rất bền, chống dính tốt, nấu ăn tiện lợi. Sẽ tiếp tục ủng hộ!",
      date: "05/09/2025",
    },
    {
      id: 6,
      name: "Đặng Văn Hùng",
      avatar: "https://i.pinimg.com/originals/6e/ea/71/6eea71cd65edef17878a46e75d2ee5f7.jpg",
      rating: 4,
      comment: "Dao và thớt sắc bén, an toàn, nhưng cần thêm mẫu mã đa dạng hơn.",
      date: "06/09/2025",
    },
  ]

  const itemsPerView = 3
  const maxIndex = Math.max(0, reviews.length - itemsPerView)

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
            Phản Hồi Của Khách Hàng
          </Typography>
          <Typography variant="body1" sx={{ color: "gray.600", mt: 2 }}>
            Xem những đánh giá chân thực từ khách hàng về sản phẩm của chúng tôi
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

          {/* Reviews Grid */}
          <Box sx={{ overflow: "hidden" }}>
            <Box
              sx={{
                display: "flex",
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                transition: "transform 0.3s ease-in-out",
                gap: 2,
              }}
            >
              {reviews.map((review) => (
                <Box
                  key={review.id}
                  sx={{
                    minWidth: `calc(${100 / itemsPerView}% - 12px)`,
                    flexShrink: 0,
                  }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      transition: "all 0.3s ease",
                      border: "2px solid transparent",
                      "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 12px 24px rgba(220, 38, 38, 0.15)",
                        border: "2px solid #dc2626",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                        <Avatar
                          src={review.avatar}
                          sx={{ width: 48, height: 48, mr: 2 }}
                        />
                        <Box>
                          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                            {review.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: "gray.500" }}>
                            {review.date}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: "flex", mb: 2 }}>
                        {[...Array(5)].map((_, index) => (
                          <svg
                            key={index}
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill={index < review.rating ? "#dc2626" : "gray.300"}
                            style={{ marginRight: 4 }}
                          >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        ))}
                      </Box>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "gray.600",
                          lineHeight: 1.6,
                          textAlign: "center",
                        }}
                      >
                        {review.comment}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Mobile Responsive Grid */}
          <Box sx={{ display: { xs: "grid", md: "none" }, gridTemplateColumns: "repeat(1, 1fr)", gap: 2, mt: 2 }}>
            {reviews.map((review) => (
              <Card
                key={review.id}
                sx={{
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.02)",
                    boxShadow: "0 8px 16px rgba(220, 38, 38, 0.15)",
                  },
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Avatar
                      src={review.avatar}
                      sx={{ width: 36, height: 36, mr: 1.5 }}
                    />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: "bold", fontSize: "0.9rem" }}>
                        {review.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "gray.500", fontSize: "0.7rem" }}>
                        {review.date}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: "flex", mb: 2 }}>
                    {[...Array(5)].map((_, index) => (
                      <svg
                        key={index}
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill={index < review.rating ? "#dc2626" : "gray.300"}
                        style={{ marginRight: 4 }}
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "gray.600",
                      lineHeight: 1.6,
                      textAlign: "center",
                      fontSize: "0.85rem",
                    }}
                  >
                    {review.comment}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default UserReviewsSection