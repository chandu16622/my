
import React from 'react'
import cat1 from '../images/cat1.jpg'
import cat2 from '../images/cat2.jpg'
import cat3 from '../images/cat3.jpg'
import cat4 from '../images/cat4.jpg'
import cat5 from '../images/cat5.jpg'
import cat6 from '../images/cat6.jpg'
import cat8 from '../images/cat8.jpg'
import cat9 from '../images/cat9.jpg'



function Card() {
      return (
        <div className='container mt-4'>
            
            <div className='row'>
                <div className='col-md-3 mb-4'>
                    <div class="card">
                        <img src={cat1} class="card-img-top fixed-height-img" alt="cute cat" />
                        <div class="card-body">
                            <p class="card-text">cute cat</p>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mb-4'>
                    <div class="card" >
                        <img src={cat2} class="card-img-top fixed-height-img" alt="cat thinking" />
                        <div class="card-body">
                            <p class="card-text">cat thinking</p>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mb-4'>
                    <div class="card" >
                        <img src={cat3} class="card-img-top fixed-height-img" alt="cutie pie" />
                        <div class="card-body">
                            <p class="card-text">cutie pie</p>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mb-4'>
                    <div class="card">
                        <img src={cat4} class="card-img-top fixed-height-img" alt="tommie" />
                        <div class="card-body">
                            <p class="card-text">tommie</p>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mb-4'>
                    <div class="card">
                        <img src={cat5} class="card-img-top fixed-height-img" alt="cutie queen" />
                        <div class="card-body">
                            <p class="card-text">cutie queen</p>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mb-4'>
                    <div class="card">
                        <img src={cat6} class="card-img-top fixed-height-img" alt="family together" />
                        <div class="card-body">
                            <p class="card-text">family together</p>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mb-4'>
                    <div class="card">
                        <img src={cat9} class="card-img-top fixed-height-img" alt="best buddies" />
                        <div class="card-body">
                            <p class="card-text">best buddies</p>
                        </div>
                    </div>
                </div>
                <div className='col-md-3 mb-4'>
                    <div class="card">
                        <img src={cat8} class="card-img-top fixed-height-img" alt="friends forever" />
                        <div class="card-body">
                            <p class="card-text">friends forever</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Card


