import React from 'react'

import Header from './Header';
import Footer from './Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import Intro from './Intro';
import Study from './Study';
import Enquiry from './Enquiry';
import Education from './Education';
import Card from './Card';

function Home() {
  return (
    <div>

      <header>
        <div
          className="bg-info text-center text-white p-5 sticky-top"
          style={{
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '200px',

          }}
        >

          <>
            <Header />
            <Home />
            <Intro />
            <Education />
            <Study />
            <Enquiry />
            <Footer/>
            <Card />
          </>
          <h1 className="text-center mb-2 text-white">
            Welcome to My Portfolio
          </h1>
          <p className="lead text-center p-3 mb-4 text-black">
            Welcome to my portfolio page! Here you will find a collection of my
            work, projects, and achievements
          </p>
        </div>
      </header>
    </div>
  )
}

export default Home
