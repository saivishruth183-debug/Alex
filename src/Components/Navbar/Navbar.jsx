import React, { useState } from 'react'
import './Navbar.css'
import Logo from '../../assets/logo.svg'
import Nav_under from '../../assets/nav_underline.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll';

const Navbar = () => {

    const [menu,setMenu] = useState("home");
  return (
    <div className='navbar'>
        <div className="nav_left">
            <img src={Logo} alt="" />
        </div>
        <div className="nav_middle">
            <ul>
                <li><AnchorLink className='anchor-link' href='#home'><p onClick={()=>setMenu("home")}>Home</p></AnchorLink>{menu==="home"?<img src={Nav_under}/>:<></>}</li>
                <li><AnchorLink className='anchor-link' offset={50} href='#about'><p onClick={()=>setMenu("about")}>About Us</p></AnchorLink>{menu==="about"?<img src={Nav_under}/>:<></>}</li>
                <li><AnchorLink className='anchor-link' offset={50} href='#service'><p onClick={()=>setMenu("service")}>Services</p></AnchorLink>{menu==="service"?<img src={Nav_under}/>:<></>}</li>
                <li><AnchorLink className='anchor-link' offset={50} href='#work'><p onClick={()=>setMenu("work")}>Portfolio</p></AnchorLink>{menu==="work"?<img src={Nav_under}/>:<></>}</li>
                <li><AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={()=>setMenu("contact")}>Contact</p></AnchorLink>{menu==="contact"?<img src={Nav_under}/>:<></>}</li>
            </ul>
        </div>
        <div className="nav_right">
            <button className='btn'><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></button>
        </div>
    </div>
  )
}

export default Navbar