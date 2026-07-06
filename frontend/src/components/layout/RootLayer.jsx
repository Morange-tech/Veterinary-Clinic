import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

const RootLayer = () => {
  return (
    <div>
        <Navbar />
        <main className="min-h-screen">
            <Outlet />
        </main>
        <Footer />
    </div>
  )
}

export default RootLayer