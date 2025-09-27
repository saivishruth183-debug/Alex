import React from 'react'
import './Footer.css'
import logo_icon from '../../assets/footer_logo.svg'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer_top">
            <div className="footer_top_left">
                <img src={logo_icon} alt="" />
                <p>I am a frontend developer from, USA with 10 years of experience in companies like Microsoft, Tesla and Apple.</p>
            </div>
            <div className="footer_top_right">
                <div className='footer_input'>
                    <img src={user_icon} alt="" />
                    <input type="text" placeholder='Enter your email' />
                </div>
                <button className='footer_btn'>Subscribe</button>
            </div>
        </div>
        <hr />
        <div className="footer_bottom">
            <div className="footer_rights">
                © 2023 Alex Bennett. All rights reserved.
            </div>
            <div className="footer_conditions">
                <p>Term of Services</p>
                <p>Privacy Policy</p>
                <p>Connect with me</p>
            </div>
        </div>
    </div>
  )
}

export default Footer