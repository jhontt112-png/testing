import React, { useState } from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className='header'>
        <div className="header-contents">
            <h2>Order your favourite food here</h2>
      <p>From the iconic Dum Biryani of Charminar to the spicy Kebabs of Gachibowli, get the authentic taste of Hyderabad delivered to your doorstep.</p>
            <button>View menu</button>
        </div>
    </div>
  )
}

export default Header