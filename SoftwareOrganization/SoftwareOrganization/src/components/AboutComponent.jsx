import React from 'react'
import AboutImage from './../assets/images/staff.jpg'
const AboutComponent = () => {
  return (
    <div>
        <div className="row justify-content-evenly p-5">
            <h4 className='text-center pb-5 py-2'>About Us</h4>
            <div className="col-md-5">
                <img src={AboutImage} className="img-fluid" alt="..."></img>
            </div>
            <div className="col-md-5">
                <p style={{textAlign:'justify'}}>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Incidunt commodi totam repellat, quas iste libero harum repellendus! Consequuntur quo mollitia ipsam commodi consequatur est earum! Impedit veritatis non quos minus. Voluptatem impedit consequuntur dolores libero ratione, aliquid dicta distinctio magni quasi vitae inventore delectus possimus minus maiores corrupti ex in vero incidunt. Vitae, temporibus! Temporibus similique voluptates saepe nostrum nobis!</p>
                <button type="button" className="btn btn-outline-danger">Explore Now</button>
            </div>
        </div>
    </div>
  )
}

export default AboutComponent