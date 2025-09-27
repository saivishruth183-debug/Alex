import React from 'react'
import './Services.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import arrow_icon from '../../assets/arrow_icon.svg'
import Service_data from '../../assets/services_data'

const Services = () => {
  return (
    <div id='service' className='service'>
      <div className="service_title">
        <h1>My Services</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="section_content">
        {Service_data.map((service, index) => {
          return (
            <div key={index} className='service_format'>
              <h3>{service.s_no}</h3>
              <h2>{service.s_name}</h2>
              <p>{service.s_desc}</p> {/* Make sure your data file has this */}
              <div className='services_readmore'>
                <p>Read More</p>
                <img src={arrow_icon} alt="" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Services
