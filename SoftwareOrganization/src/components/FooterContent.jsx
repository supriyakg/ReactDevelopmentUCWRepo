import React from 'react'
import { Link } from 'react-router'

const FooterContent = () => {
  return (
    <div>
        <div className="row bg-success justify-content-evenly p-5">
            <div className="col-md-3 text-white">
                <h6>Boby Technologies</h6>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repudiandae sequi ducimus non aspernatur!</p>
            </div>
            <div className="col-md-3 text-white ">
                <h6>Important Links</h6>
                <Link to={'/'} className='text-decoration-none text-white' style={{display:'block'}}>Home</Link>
                <Link to={'/services'} className='text-decoration-none text-white' style={{display:'block'}}>Services</Link>
                <Link to={'/about'} className='text-decoration-none text-white' style={{display:'block'}}>About</Link>
                <Link to={'/contact'} className='text-decoration-none text-white' style={{display:'block'}}>Contact</Link>
            </div>
            <div className="col-md-3 text-white">
                <h6>Address</h6>
                <p>Boby Technologies Attigupe Metro Station Vijayanagar 2nd Pahse Bangalore - 560023</p>
                <i className="bi bi-telephone-inbound"></i>
                <span>: 080-234-567-123</span>
            </div>
        </div>
    </div>
  )
}

export default FooterContent