import React from 'react'
import Navbar from '@/blocks/Navbar'
import Hero from '@/blocks/Hero'
import Project from '@/blocks/Project'
import Footer from '@/blocks/Footer'
import ContactForm from '@/blocks/Contact'
function Home() {
    return (
        <div className='bg-teal-50'>
            <Navbar ></Navbar>
            <Hero></Hero>
            <Project></Project>
            <ContactForm></ContactForm>
            <Footer></Footer>
        </div>
    )
}

export default Home