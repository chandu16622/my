

import './App.css';
import React from 'react';
import Header from './component/Header';
import Footer from './component/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import About from './component/About';
import Home from './component/Home';
import Intro from './component/Intro'; 
import Study from './component/Study';
import Enquiry from './component/Enquiry';
import Education from './Education';
import Card from './component/Card';


function App() {
  return (
    <div className="App">
      {/* <Header /> */}
      <About/>
      <Home/>
      <Intro/>
      <Study/>
      <Education/>
      <Enquiry/>
       <Footer/>
       <Card/>
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}
      {/* <Footer /> */}
    </div>


  );
}

export default App;
