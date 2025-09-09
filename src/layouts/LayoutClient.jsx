import React from 'react'
import HeaderClient from '../components/HeaderClient'
import { Outlet } from 'react-router-dom'
import FooterClient from '../components/FooterClient'

const LayoutClient = () => {
  return (
    <>
    <HeaderClient />
    <Outlet />
    <FooterClient />
    </>
  )
}

export default LayoutClient