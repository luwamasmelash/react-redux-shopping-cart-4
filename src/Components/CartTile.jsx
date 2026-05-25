import React from 'react'
import { useDispatch } from 'react-redux'
import { removeFromCart } from './Redux/Slice/CartSlice';


export const CartTile = ({cartTile}) => {

    const dispatch = useDispatch();

     function handleRemoveFromCart(){
        dispatch(removeFromCart(cartTile.id))
      }

  return (
    <>
      <div className='flex items-center p-5 justify-between bg-red-500 mt-2 rounded'>
        <div className='flex p-3'>
            <img 
                src={cartTile?.image}
                alt={cartTile?.title} 
                className='h-28 rounded-lg'
                />
            <div className='ml-10 self-start space-y-5'>
                <h1 className='text-xl text-white font-bold'>{cartTile?.title}</h1>
                <p>{cartTile?.price}</p>
            </div>
        </div>
        <div>
            <button
             className='bg-red-950 text-white border-2 rounded-lg font-bold p-3'
             onClick={handleRemoveFromCart}
            >Remove from Cart</button>
        </div>
      </div>
    </>
  )
}
