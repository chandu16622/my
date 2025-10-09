

import './App.css';
import React from 'react';
import Header from './component/Header';
import Footer from './component/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import Intro from './component/Intro';
import Study from './component/Study';
import Enquiry from './component/Enquiry';
import Education from './component/Education';
import Card from './component/Card';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './component/Home';

// function AllComponents() {
//   return (
//     <>
//       <Header />
//       <Home />
//       <Intro />
//       <Education />
//       <Study />
//       <Enquiry />
//       <Card />
//     </>
//   )
// }

function App() {
  return (
    <Router>

      <div className="App">
        <Header />
        <Routes>
          {/* <Route path='/' element={<AllComponents />} /> */}
          <Route path="/" element={<Home />} />
          <Route path="/Intro" element={<Intro />} />
          <Route path="/Education" element={<Education />} />
          <Route path="/Study" element={<Study />} />
          <Route path="/Enquiry" element={<Enquiry />} />
          <Route path="/Card" element={<Card />} />

        </Routes>
           <Footer />
         </div>
      

    </Router>


  );
}

export default App;
