import React, { Component } from 'react'
export class ContactUs extends Component {  
    render() {
    return (
        <div className='contact-us'>
            <h1>Contact Us</h1>
            <p>If you have any questions, suggestions, or feedback, feel free to reach out to us!</p>
            <form className='contact-form'>
                <label>
                    Name:
                    <input type="text" name="name" required />
                </label>
                <label>
                    Email:
                    <input type="email" name="email" required />
                </label>
                <label>
                    Message:    
                    <textarea name="message" required></textarea>
                </label>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
  }
}

export default ContactUs