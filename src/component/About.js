import React from 'react'

function About() {
  return (
     <nav class="navbar navbar-expand-lg navbar-dark bg-body-secondary p-3 sticky-top">
        <div class="container">
            <a class="navbar-brand fw-bold text-black" href="#">My Portfolio</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarNav">
                <div class="navbar-nav ms-auto">
                   
                    <a class="nav-link text-primary" href="#about">About</a>
                    <a class="nav-link text-primary" href="#skills">Skills</a>
                    <a class="nav-link text-primary" href="#education">Education</a>
                    <a class="nav-link text-primary" href="#contact">Contact</a>
                   </div>
            </div>
            </div>
    </nav>
  )
}

export default About
