import React from 'react'
import Navbar from '../componentes/Navbar'
import Header from '../componentes/Header'
import BlogList from '../componentes/BlogList'
import NewsLatter from '../componentes/NewsLatter'
import Footer from '../componentes/Footer'

const Home = () => {
  return (
    <>
      <Navbar/>
      <Header/>
      <BlogList/>
      <NewsLatter/>
      <Footer/>
    </>
      
    
  )
}

export default Home