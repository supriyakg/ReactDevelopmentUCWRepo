import React from 'react'
import GrowthImage from './../assets/images/growth1.jpg'
const GrowthComponent = () => {
    return (
        <div>
            <div className="row justify-content-evenly p-4">
                <h4 className='text-center pb-5'>Our Organization Growth</h4>
                <div className="col-md-5 ">
                    <img src={GrowthImage} className="img-fluid rounded-5" alt="Growth Image"></img>
                </div>
                <div className="col-md-5">
                    <h6>MySQL Development</h6>
                    <div className="progress mb-4" role="progressbar" aria-label="Success example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar text-bg-success" style={{width:'25%'}} >25%</div>
                    </div>
                    <h6>Springboot Development</h6>
                    <div className="progress mb-4" role="progressbar" aria-label="Info example" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar text-bg-info" style={{width:'50%'}}>50%</div>
                    </div>
                    <h6>Bootstrap Development</h6>
                    <div className="progress mb-4" role="progressbar" aria-label="Warning example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar text-bg-warning" style={{width:'75%'}}>75%</div>
                    </div>
                    <h6>JavaScript Development</h6>
                    <div className="progress mb-4" role="progressbar" aria-label="Danger example" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar text-bg-danger" style={{width:'100%'}}>100%</div>
                    </div>
                    <h6>React Native Development</h6>
                    <div className="progress mb-4" role="progressbar" aria-label="Info example" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                        <div className="progress-bar text-bg-info" style={{width:'50%'}}>50%</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GrowthComponent