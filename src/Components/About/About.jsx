import React from 'react'
import './About.css'
import About_Img from '../../assets/about_profile.svg'
import theme_pattern from '../../assets/theme_pattern.svg'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about_title">
            <h1>About me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about_section">
            <div className="about_left">
                <img src={About_Img} alt="" />
            </div>
            <div className="about_right">
                <div className="about_para">
                    <p>I am an experienced Frontend Developer with over a decade of professional expertise in the field. Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth.</p>
                    <p>My passion for frontend development is not only reflected in my extensive experience but also in the enthusiasm and dedication I bring to each project.</p>
                </div>
                <div className="about_skills">
                    <div className="about_skill"><p>HTML & CSS</p><hr style={{width:"40%"}}/></div>
                    <div className="about_skill"><p>React Js</p><hr style={{width:"70%"}}/></div>
                    <div className="about_skill"><p>JavaScript</p><hr style={{width:"50%"}}/></div>
                    <div className="about_skill"><p>Next JS</p><hr style={{width:"45%"}}/></div>
                </div>
            </div>
        </div>
        <div className="about_achivements">
            <div className="about_achivement">
                <h1>10+</h1>
                <p>YEARS OF EXPERIENCE</p>
            </div>
            <hr />
            <div className="about_achivement">
                <h1>90+</h1>
                <p>PROJECTS COMPLETED</p>
            </div>
            <hr />
            <div className="about_achivement">
                <h1>15+</h1>
                <p>HAPPY CLIENTS</p>
            </div>
        </div>
    </div>
  )
}

export default About