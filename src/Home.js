import React, {useEffect} from 'react';
import { Link } from 'react-router-dom';
import video1 from './ecommerce_videos.mp4';
import image1 from './oil.jpeg';
import image2 from './rice.jpeg';
import image3 from './roohafza.jpeg';
import image4 from './organic apple.jpeg';
import image5 from './bread1.jpeg';
import breakfast from './breakfast.jpeg';
import diary from './diary.jpeg';
import oilghee from './oilghee.jpeg';
import baking from './baking.jpeg';
import sauces from './sauces.jpeg';
import frozen from './frozen.jpeg';
import Rice from './Rice.jpg';
import home_need from './homeneed.jpeg';
import cleaning from './cleaning.jpeg';
import p_care from './p-care.jpeg';
import storeImage from './grocerystore.jpg';
import deal2 from './kabab.jpeg';
import deal3 from './oil.jpeg';
import deal4 from './organic apple.jpeg';
import deal5 from './skincare.jpeg';
import deal6 from './spreads.jpeg';
import deal7 from './crockery.jpeg';
import deal8 from './cook-paste.jpeg';
import './Home.css';
const Home = () => {
  useEffect(() => {
    const items = document.querySelectorAll('.deals-slider-item');
    const itemCount = items.length;
    const angle = 360 / itemCount;
    const radius = window.innerWidth < 768 ? 200 : 400; // Adjust radius based on screen width
  
    items.forEach((item, index) => {
      const rotateY = angle * index;
      item.style.transform = `rotateY(${rotateY}deg) translateZ(${radius}px)`;
    });
  
    document.querySelector('.deals-slider').style.visibility = 'visible';
  }, []);
  
    return (
        <>
        <div className='w-full h-screen mt-10 relative'>
     <video className='w-full h-full object-cover' src={video1} autoPlay muted loop>
     </video>
     <p className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl text-white font-bold text-center px-4'>
  Fresh Groceries Delivered Fast
</p>
     </div>  
     <h2 className="text-4xl font-bold text-center mb-10 mt-20">Trending Products</h2>
     <div className=' w-full flex items-center justify-center gap-8 mt-10 overflow-hidden '>
        <div className='moveRight '>
        <div className='w-60 bg-white p-4 rounded flex flex-col items-center'>
    <img src={image1} alt='Oil' className='w-full h-40 object-cover'/>
    <p className='text-lg mt-2 font-semibold'>Sunflower Oil</p>
    <p>RS: 500 / Litre</p>
  </div>
  <div className='w-60 bg-white shadow-md p-4 rounded flex flex-col items-center'>
    <img src={image2} alt='Rice' className='w-full h-40 object-cover'/>
    <p className='text-lg mt-2 font-semibold'>Basmati Rice</p>
    <p>RS: 300 / Kg</p>
  </div>
  <div className='w-60 bg-white shadow-md p-4 rounded flex flex-col items-center'>
    <img src={image3} alt='Rice' className='w-full h-40 object-cover'/>
    <p className='text-lg mt-2 font-semibold'>Rooh Afza</p>
    <p>RS: 450 / Litre</p>
  </div>
  <div className='w-60 bg-white shadow-md p-4 rounded flex flex-col items-center'>
    <img src={image4} alt='Rice' className='w-full h-40 object-cover'/>
    <p className='text-lg mt-2 font-semibold'>Organic Apple Jam</p>
    <p>RS: 500 </p>
  </div>
  <div className='w-60 bg-white shadow-md p-4 rounded flex flex-col items-center'>
    <img src={image5} alt='Rice' className='w-full h-40 object-cover'/>
    <p className='text-lg mt-2 font-semibold'>Bread</p>
    <p>RS: 200</p>
  </div>
     </div>
     </div>
{/* Weekly Deals Section */}
<h2 className="text-4xl font-bold text-center mt-20">Weekly Deals</h2>

<div className="deals-slider-container mt-20">
  <div className="deals-slider">
    <div className="deals-slider-item">
      <img src={deal2} alt="Kabab & Kofta" />
      <div className="p-4">
        <h3 className="text-2xl font-semibold">Kabab & Kofta</h3>
        <p className="text-lg text-gray-600">Special Deal: 15% off</p>
      </div>
    </div>

    <div className="deals-slider-item">
      <img src={deal3} alt="Cooking Oil" />
      <div className="p-4">
        <h3 className="text-2xl font-semibold">Cooking Oil</h3>
        <p className="text-lg text-gray-600">Special Deal: 30% off</p>
      </div>
    </div>

    <div className="deals-slider-item">
      <img src={deal4} alt="Organic Apple Jam" />
      <div className="p-4">
        <h3 className="text-2xl font-semibold">Organic Apple Jam</h3>
        <p className="text-lg text-gray-600">Special Deal: 10% off</p>
      </div>
    </div>

    <div className="deals-slider-item">
      <img src={deal5} alt="Skin Care" />
      <div className="p-4">
        <h3 className="text-2xl font-semibold">Skin Care</h3>
        <p className="text-lg text-gray-600">Special Deal: 25% off</p>
      </div>
    </div>

    <div className="deals-slider-item">
      <img src={deal6} alt="Spreads" />
      <div className="p-4">
        <h3 className="text-2xl font-semibold">Spreads</h3>
        <p className="text-lg text-gray-600">Special Deal: 25% off</p>
      </div>
    </div>

    <div className="deals-slider-item">
      <img src={deal7} alt="Crockery" />
      <div className="p-4">
        <h3 className="text-2xl font-semibold">Crockery</h3>
        <p className="text-lg text-gray-600">Special Deal: 25% off</p>
      </div>
    </div>

    <div className="deals-slider-item">
      <img src={deal8} alt="Sauces" />
      <div className="p-4">
        <h3 className="text-2xl font-semibold">Sauces</h3>
        <p className="text-lg text-gray-600">Special Deal: 25% off</p>
      </div>
    </div>
  </div>
</div>

      <h2 className="text-4xl font-bold text-center mt-20 ">Categories</h2>
     <h3 className="text-center text-xl mt-4 text-gray-600">Browse essentials by category and discover new favorites</h3>
<div className="flex flex-col md:flex-row flex-wrap gap-10  items-stretch justify-center mt-10 mx-20">
<Link to="/category/Breakfast" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10  h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={breakfast} alt="" className="w-full h-full object-cover" /> 
    </div>
    <p className="mt-4">Breakfast Essentials</p>
  </div>
  </Link>
  <Link to="/category/Dairy" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10  h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={diary} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Milk & Dairy Products</p>
  </div>
  </Link>
  <Link to="/category/Oil_Ghee" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10 h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={oilghee} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Oil & Ghee Products</p>
  </div>
  </Link>
  <Link to="/category/Baking" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10  h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={baking} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Baking Products</p>
  </div>
  </Link>
  <Link to="/category/Sauces" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10  h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={sauces} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Sauces & Pastes</p>
  </div>
  </Link>
  <Link to="/category/Frozen" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10  h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={frozen} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Frozen Products</p>
  </div>
  </Link>
  <Link to="/category/Rice_Dalain" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10  h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={Rice} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Rice & Dalain</p>
  </div>
</Link>
<Link to="/category/Home_Need" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10  h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={home_need} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Home Need Essentials</p>
  </div>
</Link>
<Link to="/category/Cleaning" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10  h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={cleaning} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Cleaning Essentials</p>
  </div>
</Link>
<Link to="/category/Personal_Care" className='block w-full md:w-1/6'>
  <div className="flex flex-col items-center text-2xl border border-gray-400 p-10 mb-10 h-96">
    <div className="w-full h-3/4 overflow-hidden">
      <img src={p_care} alt="" className="w-full h-full object-cover" />
    </div>
    <p className="mt-4">Personal Care</p>
  </div>
  </Link>
  <div className="flex flex-col md:flex-row items-center mb-10 mt-20 px-30  mx-10">
  <img src={storeImage} alt="" className="w-full md:w-1/2 h-96 object-cover" />
  <div className="w-full md:w-1/2 p-6 text-center md:text-left">
    <h2 className="text-4xl font-bold mb-4">Your Friendly Grocery Store</h2>
    <p className="text-xl">
    Discover everything you need for your home and family—all in one place. 
      From fresh produce and dairy to snacks, frozen foods, personal care products, and cleaning essentials, 
      our grocery store offers high-quality products at great prices. We’re committed to providing an excellent shopping experience, 
      with fast checkout, friendly service, and regular promotions to help you save more.
    </p>
  </div>
</div>
</div>

{/* // JSX for Customer Reviews Section */}
<section className="bg-gray-50 py-16 px-24">
  <h2 className="text-4xl font-bold text-center mb-10">What Our Customers Are Saying</h2>
  <div className="w-full  px-4">
    <div className="flex flex-col md:flex-row  gap-4   texl-xl">
      
      {/* Review 1 */} 
      <div className="bg-white p-6 rounded-lg shadow-2xl w-1/3 text-xl ">
        <p className="mb-4">"Amazing products, great quality! I love the organic apple jam. Delivered on time as promised."</p>
        <p className="font-semibold">Sufyan</p>
        <div className="text-yellow-400 mt-2">
          <span>⭐⭐⭐⭐⭐</span>
        </div>
      </div>

      {/* Review 2 */}
      <div className="bg-white p-6 rounded-lg shadow-2xl  w-1/3 text-xl">
        <p className="mb-4">"Quick and easy shopping experience. The bread I ordered was fresh and delicious!"</p>
        <p className="font-semibold">Hifzain</p>
        <div className="text-yellow-400 mt-2">
          <span>⭐⭐⭐⭐⭐</span>
        </div>
      </div>

      {/* Review 3 */}
      <div className="bg-white p-6 rounded-lg shadow-2xl  w-1/3 text-xl">
        <p className="mb-4">"Great prices and friendly customer service. I highly recommend this store!"</p>
        <p className="font-semibold ">Shawaiz</p>
        <div className="text-yellow-400 mt-2">
          <span>⭐⭐⭐⭐</span>
        </div>
      </div>
    </div>
  </div>
</section>

     </>
    )
}
export default Home;