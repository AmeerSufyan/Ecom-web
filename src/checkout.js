import  React, {useState} from 'react';

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState('');
   
    return (
        <>
        <div className='bg-black mx-auto  mt-56 md:mt-36 mb-20 flex flex-col max-w-4xl'>
            <h1 className='text-center text-white mt-10 text-4xl'>Checkout Form</h1> 
            <label className='text-white text-xl ml-5'>Order ID</label> 
            <input type='tel' placeholder='Filled with order id automatically' className='p-3 rounded-md m-5' required/>
            <label className='text-white text-xl ml-5'>Full Name</label> 
            <input type='text' placeholder='Enter Your Name' className='p-3 rounded-md m-5' required/>
            <label className='text-white text-xl ml-5'>Phone Number</label> 
            <input type='tel' placeholder='Enter Phone Number' className='p-3 rounded-md m-5' required/>
            <label className='text-white text-xl ml-5'>Email</label> 
            <input type='email' placeholder='Enter Your Email' className='p-3 rounded-md m-5' required/>
            <label className='text-white text-xl ml-5'>Address</label> 
            <input type='text' placeholder='Enter Your Address' className='p-3 rounded-md m-5' required/>
            <label className='text-white text-xl ml-5'>City</label> 
            <input type='text' placeholder='Enter Your City' className='p-3 rounded-md m-5' required/>
            <label className='text-white text-xl ml-5'>ZipCode</label> 
            <input type='text' placeholder='Enter ZipCode' className='p-3 rounded-md m-5' required/>
            <label  htmlFor='payment' className='text-white text-xl ml-5'>Payment Method</label>
            <select id='payment' value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className='p-3 rounded-md m-5'>
                <option>Cash On Delivery</option>
                <option value='bank-details'>Bank Details</option>
            </select>
            {paymentMethod === 'bank-details' && (
                <>
                <div className='m-5  text-xl bg-white p-2 rounded-md'>
                  <p><strong>Bank Name:</strong>  National Bank of Pakistan</p>
                  <p><strong>Account Username:</strong>  Ameer Sufyan</p>
                  <p><strong>Account Number:</strong>  7543875487583457</p>
                  <p><strong>Branch Code:</strong>  8658</p>
                </div>
                <p className='text-white text-xl ml-5'>Kindly mention your order id while paying.</p>
                </>
            )}
          
            <button className='mb-10 bg-red-500 text-white p-3 m-5 rounded-md text-lg'>Continue to Checkout</button>
            </div>
        </>
    )
}
export default Checkout;