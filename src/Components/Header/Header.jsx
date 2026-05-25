import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

export const Header = () => {
 
    const cart = useSelector(state => state.cart)

  return (
    <div>
        <nav className='flex items-center justify-between h-20 max-w-full mx-auto'>
            <Link to={'/'}>
                <div className="ml-5">
                    <h1 className='text-red-900 font-bold text-xl sm:text-3xl cursor-pointer tracking-wide'>REACT REDUX SHOPPING CART</h1>
                </div>
            </Link>
            <ul className='flex list-none m-20 items-center space-x-10 text-gray-800 font-semibold'>
                <Link to={'/'}>
                    <li className='cursor-pointer'>Home</li>
                </Link>
                <Link to={'/cart'}>
                    <li className='cursor-pointer '>Cart<span className='bg-red-900 text-white text-sm p-1 justify-top rounded-lg ml-1'>{cart.length}</span></li>
                </Link>
            </ul>
        </nav>
    </div>
  )
}
