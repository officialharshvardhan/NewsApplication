import React, { Component } from 'react'
import './Home.css'
import ContactUs from './ContactUs'
export class Home extends Component {
    handleClick = () => {
      window.location.href = '/general';
    }
  render() {
    return (
    <>
      <div className='home'>
        <h1>Welcome to the News App</h1>
        <p>Stay updated with the latest news from around the world.</p>
        <button className='explore-button' onClick={this.handleClick}>Explore News</button>
      </div>
      <ContactUs />
    </>
    )
  }     
}