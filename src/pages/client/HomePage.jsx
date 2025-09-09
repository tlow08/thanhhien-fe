import React from "react";
import HeroBanner from "../../components/HeroBanner";
import ProductCategoriesSlider from "../../components/ProductCategoriesSlider";
import AdvertisementBanner from "../../components/AdvertisementBanner";
import BrandShowcaseSlider from "../../components/BrandShowcaseSlider";
import BestSellingProductsSlider from "../../components/BestSellingProductsSlider";
import DiscountProductsSlider from "../../components/DiscountProductsSlider";
import NewsSection from "../../components/NewsSection";
import UserReviewsSection from "../../components/UserReviewsSection";

const HomePage = () => {
  return (
    <div>
      <HeroBanner />

      <ProductCategoriesSlider />

      <AdvertisementBanner type="shipping" />
      
      <DiscountProductsSlider />

      <AdvertisementBanner type="promotion" />

      <BrandShowcaseSlider />

      <AdvertisementBanner type="warranty" />

      <BestSellingProductsSlider />

      <AdvertisementBanner type="support" />

      <NewsSection />

      <UserReviewsSection />
    </div>
  );
};

export default HomePage;
