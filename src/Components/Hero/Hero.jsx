import React from 'react'
import './Hero.css'
import Hero_Img from '../../assets/profile_img.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={Hero_Img} alt="" />
        <h1><span>I'm Alex Bennett,</span> frontend developer based in USA.</h1>
        <p>I am a frontend developer from California, USA with 10 years of experience in multiple companies like Microsoft, Tesla and Apple.</p>
        <div className="hero_action">
            <div className="hero_connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
            <div className="hero_resume">My resume</div>
        </div>
    </div>
  )
}

export default Hero