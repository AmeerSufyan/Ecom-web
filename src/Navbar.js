import React, { useRef, useEffect,useState } from 'react';
import { NavLink } from 'react-router-dom';
import image from './shopping-cart_5566360.png';
import { FaBars, FaTimes, FaShoppingCart,FaChevronUp, FaChevronDown } from 'react-icons/fa';
import Faqs from './FaqPopup';

const Navbar = ({ searchTerm, setSearchTerm, cartCount, categoryData }) => {
  const [menuopen, setmenuopen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSeleted] = useState(null);
  const dropDown = useRef(null);
  // For Faqs
  const [showFaq, setShowFaq] = useState(false);
  const faqButtonRef = useRef(null); // Reference for the FAQ button
  const [faqPosition, setFaqPosition] = useState({ top: 0, left: 0 });
  const toggleDropDown = () => setIsOpen(!isOpen);

  const handleOptionClick = () => {
    setSeleted();
    setIsOpen(false); //closes dropdown on click
  };
  const handleFaqClick = () => {
    const rect = faqButtonRef.current.getBoundingClientRect();
    setFaqPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
    });
    setShowFaq(true); // Show the FAQ popup
  };
  // close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if(dropDown.current && !dropDown.current.contains(event.target)){
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return  () => document.removeEventListener('mousedown', handleClickOutside); 
  }, []);

  return (
    <header className='flex bg-black text-white items-center flex-wrap justify-between fixed w-full z-50 gap-8 px-6 py-2 md:px-10'>
      {/* Logo */}
      <img src={image} alt="Logo" className='w-20 h-15 md:ml-20 rounded py-2' />

      {/* Mobile menu toggle button */}
      <button className='md:hidden text-2xl ml-30' onClick={() => setmenuopen(!menuopen)}>
        {menuopen ? <FaTimes /> : <FaBars />}
      </button>
   
      {/* Navbar Links */}
      <div
        className={`${
          menuopen ? 'flex' : 'hidden'
        } flex-col md:flex md:flex-row md:space-x-16 text-lg font-medium absolute md:static top-44 left-0 w-full md:w-auto bg-black md:bg-transparent px-6 md:px-3 transition-all duration-300 ease-in-out`}
      >
        <NavLink exact to="/" onClick={() => setmenuopen(false)} activeClassName="text-red-500" className="text-white">Home</NavLink>
        <NavLink to="/aboutus" onClick={() => setmenuopen(false)} className="text-white" activeClassName="text-red-500">About</NavLink>
        <NavLink to="/contactus" onClick={() => setmenuopen(false)} className="text-white" activeClassName="text-red-500">Contact</NavLink>
        <div ref={dropDown}>
       <button onClick={toggleDropDown} className='text-xl flex gap-1 items-center'>
       {selected || 'Categories'}
       {isOpen ?  <FaChevronUp /> : <FaChevronDown />}
       </button>
      {isOpen && (
      <ul className='absolute bg-black rounded-md z-50 mt-2'>
          {Object.keys(categoryData).map((category) => (
            <li key={category} className='bg-white p-1 cursor-pointer text-black m-4 rounded-md'>
              <NavLink  
                to={`/category/${category}`}
                onClick={handleOptionClick}
                activeClassName="text-red-500" 
              >
                {category.replace(/_/g, ' ')} Products
              </NavLink>
            </li>
            
          ))        
}
      </ul>
     )}
     </div>
     <div>
     <button ref={faqButtonRef}
       onClick={handleFaqClick} className='text-xl'
       >FAQ</button>
      </div>
      </div>
      <Faqs isOpen={showFaq} onClose={() => setShowFaq(false)} position={faqPosition}/>
      {/* Right section with search bar and cart icon */}
      <div className="md:mr-20 flex items-center md:gap-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-64 px-6 py-2 rounded-full text-black focus:outline-none"
        />

        <NavLink
          to="/login"
          onClick={() => setmenuopen(false)}
          className="animated-button px-5 py-2 uppercase tracking-wider font-medium ml-5 md:ml-20"
        >
          Login
        </NavLink>

        <NavLink to="/cart" className="text-white text-4xl flex gap-2 ml-5">
          <FaShoppingCart/><sup>{cartCount}</sup>
        </NavLink>

      </div>
    </header>
    
  );
}

export default Navbar;
