import React from 'react'
import homePageImg from '../img/home.jpg'

const HomePage = () => {
  return (
    <div className='pt-16'>
                    <div>
                      <div className='border border-black'>
                        <input type="text" placeholder='search your product' className='form-control text-amber-950' />
                      </div>
                        <img src={homePageImg} alt="home page" className='w-screen h-screen object-cover' />
                    </div>
                </div>
    
  )
}

export default HomePage