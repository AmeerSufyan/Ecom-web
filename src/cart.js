import React from 'react';
import video2 from './cartvideo.mp4';
import {Link} from 'react-router-dom';
const Cart = ({cart, removeFromCart, updateQty, clearCart}) => {
    const totalPrice = cart.reduce((total, item) => total + item.price*item.qty, 0);
    return(
        <>
        <div className='w-full h-screen'>
        <video className="w-full h-full mt-20"   src={video2} autoPlay muted loop></video>
        </div>
        <p className='text-4xl font-bold text-center pt-10'>Your Cart</p>
        <div >
        {cart.length === 0 ? (
            <p className='text-xl text-center mt-10 mb-20'>Your cart is empty</p>
            
        ): (
            <div className='md:ml-10 md:mr-20'>
            <table className='min-w-full text-center mt-10'>
                 <thead  >
                          <tr className='text-2xl font-bold'>
                           <th>Product Image</th>
                           <th>Product Name</th>
                           <th>Product Price</th>
                           <th>Product Quantity</th>
                           <th>Action</th>
                           </tr>
                        </thead>
                        <tbody>
                {cart.map((item) => (
                     <tr key={item.id} className='text-xl'>
                        <td className=' mt-5 text-sm md:text-xl'>
                            <div className='flex justify-center'>
                           <img src={item.imageUrl} alt={item.name} className='w-20 md:w-40 h-20 md:h-40'/></div></td>
                           <td>{item.name}</td>
                            <td>RS: {item.price}</td>
                            <td><input type="number" value={item.qty} className='border border-black w-20 h-10 rounded-lg' onChange={(e) => updateQty(item.id, parseInt(e.target.value))}/></td>
                            <td><button className="bg-red-500 text-white rounded-lg w-sm text-sm md:w-1/2  p-2 md:h-10"onClick={() => removeFromCart(item.id)}>Remove</button></td>
                        </tr>
                ))}
                <tr>
                   <td className='flex justify-center mb-20 mt-10 font-bold text-xl '> 
                    Total: RS: {totalPrice.toFixed(2)}</td>
                </tr>              
            </tbody>
            </table>
            <div className='w-1/2 mx-auto flex justify-center gap-10  '>
            <button className="bg-red-500 text-white rounded-lg w-sm text-sm md:text-lg md:w-1/3 p-2 md:h-10 mb-10"onClick={() => clearCart()}>Clear Cart</button> 
            <button  className="bg-red-500 text-white rounded-lg w-lg text-sm md:text-lg md:w-1/3 p-2 md:h-10 mb-10"> <Link to="/checkout">Checkout</Link></button> 
            </div>
            </div>
        )}
       </div>
      
        </>
    )
} 
export default Cart