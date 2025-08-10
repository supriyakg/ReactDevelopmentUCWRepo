import React from 'react'
import TeamMemberImg from './../assets/images/user1.jpg'
const TeamMembersComponent = () => {
    return (
        <div>
            <div className="row justify-content-evenly p-5">
                <h4 className='text-center pb-5'>Our Team Members</h4>
                <div className="col-md-3">
                    <div className="card">
                        <img src={TeamMemberImg} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Santosh</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={TeamMemberImg} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Pranay</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={TeamMemberImg} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Rakesh</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row justify-content-evenly p-5">
                <div className="col-md-3">
                    <div className="card">
                        <img src={TeamMemberImg} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Yathish</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={TeamMemberImg} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Chethan</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={TeamMemberImg} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Sanjay</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TeamMembersComponent