import React from 'react'
import ServiceImage from './../assets/images/service1.jpg'
const ServicesComponent = () => {
    return (
        <div>
            <div className="row justify-content-evenly p-5">
                <h4 className='text-center pb-5'>Our Services</h4>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Springboot</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Bootstrap</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">React</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row justify-content-evenly p-5">
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Playwright</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div class="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Selenium</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">DevOps</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServicesComponent