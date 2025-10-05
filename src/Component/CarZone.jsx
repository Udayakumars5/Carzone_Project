import React from 'react'
import './CarZone.css'
import carback from'../Assets/carback.jpg'

const CarZone = () => {
  return (
    <div>

<div>
  <span className='position' >Geared Up for Luxury Rental's</span>
  <span className='relative' >Rent • Ride • Repeat </span>
  <button className='booking' >Book Now</button>
  <label><img className='car' src={carback} alt='my fault' /></label>
</div>
  </div>
  )
}

export default CarZone  
 