import React from 'react'
import productImg from '../img/product.jpg'

const Product = () => {
  return (
    <div className='pt-16'>
        <img src={productImg} alt="product image" className='w-screen h-screen object-cover'  />

    </div>
  )
}

export default Product