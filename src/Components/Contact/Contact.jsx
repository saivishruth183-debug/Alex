import React from 'react'
import './Contact.css'
import Array_icon from '../../assets/theme_pattern.svg'
import Mail_icon from '../../assets/mail_icon.svg'
import Call_icon from '../../assets/call_icon.svg'
import Location_icon from '../../assets/location_icon.svg'

const Contact = () => {

    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "c79c1ce2-d728-4c56-89e4-30aa9dfe7e67 ");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };


  return (
    <div id='contact' className='contact'>
        <div className="contact_title">
            <h1>Get in touch</h1>
            <img src={Array_icon} alt="" />
        </div>
        <div className="contact_section">
            <div className="contact_left">
                <h1>Let's talk</h1>
                <p>I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.</p>
                <div className="contact_details">
                    <div className="contact_detail">
                        <img src={Mail_icon} alt="" /><p>greatstackdev@gmail.com</p>
                    </div>
                    <div className="contact_detail">
                        <img src={Call_icon} alt="" /><p>+772-825-524</p>
                    </div>
                    <div className="contact_detail">
                        <img src={Location_icon} alt="" /><p>CA, United States</p>
                    </div>
                </div>
            </div>
            <form onSubmit={onSubmit} className="contact_right">
                <label htmlFor="">Your Name</label>
                <input type="text" placeholder='Enter your name' name='name' />
                <label htmlFor="">Your Email</label>
                <input type="email" placeholder='Enter your email' name='email' />
                <label htmlFor="">Write your message here</label>
                <textarea name="message" cols="30" rows="10" placeholder='Enter your message'></textarea>
                <button type='submit' className='contact_submit'>Submit now</button>
            </form>
        </div>
    </div>
  )
}

export default Contact