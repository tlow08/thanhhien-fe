import React from 'react'
import LayoutClient from '../layouts/LayoutClient'
import HomePage from '../pages/client/HomePage'
import ShopPage from '../pages/client/ShopPage'
import NewsPage from '../pages/client/NewsPage'
import LayoutAdmin from '../layouts/LayoutAdmin'
import Dashboard from '../pages/admin/Dashboard'
import { useRoutes } from 'react-router-dom'
import AboutUs from '../pages/client/AboutUs'
import ContactUs from '../pages/client/ContactUs'
import ProductDetail from './../pages/client/ProductDetail';
import OrderTracking from '../pages/client/OrderTracking'

const AppRouter = () => {
    const routerConfig = [
        {
            path: "/",
            element: <LayoutClient />,
            children: [
                {path: "/", element: <HomePage />},
                {path: "/shop", element: <ShopPage />},
                {path: "/news", element: <NewsPage />},
                {path: "/aboutUs", element: <AboutUs />},
                {path: "/contactUs", element: <ContactUs />},
                {path: "/product/:id", element: <ProductDetail />},
                {path: "/order-tracking", element: <OrderTracking />},
            ]
        },
        {
            path: "/admin",
            element: <LayoutAdmin />,
            children: [
                {path: "dashboard", element: <Dashboard />},
            ]
        }
    ]
    const routes = useRoutes(routerConfig)
  return {routes}
}

export default AppRouter