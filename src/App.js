import React, {useState, useEffect} from "react";
import {BrowserRouter as Router, Route, Switch} from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Cart from './cart';
import Home from './Home'
import Login from "./Login";
import Register from "./Register";
import CategoryPage from "./Categorypage";
import AboutUs from './Aboutus';
import ContactUs from './ContactUs';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify';
import Checkout from "./checkout";
import Faqs from "./FaqPopup";
import ScrollToTop from "./scrollToTop";

function App(){
  const [cart ,setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved): [];
  });
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if(exists){
      setCart(cart.map((item) => item.id === product.id ? {...item, qty: item.qty} : item))
      toast.info('Item already in cart', {
        position: "top-right"
      })
    }
    else {
      setCart([...cart, {...product, qty:1}]);
      toast.success("Item added successfully", {
        position: "top-right",
      })
    }
  }
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id))
    toast.error("Item removed from cart")
  };
  const updateQty = (id, n_qty) => {
    setCart(cart.map((item) => item.id === id ? {...item, qty: Number(n_qty)}: item))
  }
  const clearCart = () => {
    setCart([]);
  }
  const [searchTerm, setSearchTerm] = useState("");
  const categories = {
    Breakfast: [
      {id: '6', name: "Bread", imageUrl: "/Breakfast_images/bread.jpeg", price: 150 },
      {id: '7', name: "Breakfast-mixes", imageUrl: "/Breakfast_images/breakfast-mixes.jpeg", price: 300 },
      {id: '8', name: "Buns", imageUrl: "/Breakfast_images/buns.jpeg", price: 50 },
      {id: '9', name: "Cakes", imageUrl: "/Breakfast_images/cakes.jpeg", price: 100 },
      {id: '10', name: "Cereals", imageUrl: "/Breakfast_images/cereals.jpeg", price: 300 },
      {id: '11', name: "Egg", imageUrl: "/Breakfast_images/egg.jpeg", price: 60 },
      {id: '12', name: "Honey", imageUrl: "/Breakfast_images/honey.jpeg", price: 500 },
      {id: '13', name: "Jams", imageUrl: "/Breakfast_images/jams.jpeg", price: 200 },
      {id: '14', name: "Pasteries", imageUrl: "/Breakfast_images/pasteries.jpeg", price: 100 },
      {id: '15', name: "Oats_porridge", imageUrl: "/Breakfast_images/oats_porridge.jpeg", price: 400 },
      {id: '16', name: "Roti", imageUrl: "/Breakfast_images/roti.jpeg", price: 30 },
      {id: '17', name: "Rusks", imageUrl: "/Breakfast_images/rusks.jpeg", price: 100 },
      {id: '18', name: "Spreads", imageUrl: "/Breakfast_images/spreads.jpeg", price: 600 },
      {id: '19', name: "Syrups", imageUrl: "/Breakfast_images/syrups.jpeg", price: 150 },
  ],
  Dairy: [
      {id: '20', name: 'Butter', imageUrl: "/Dairy_images/butter.jpeg", price: 1500},
      {id: '21', name: 'Cheese', imageUrl: "/Dairy_images/cheese.jpeg", price: 800},
      {id: '22', name: 'Flavoured Milk', imageUrl: "/Dairy_images/flavor-milk.jpeg", price: 600},
      {id: '23', name: 'Powdered Milk', imageUrl: "/Dairy_images/powder-milk.jpeg", price: 1000},
      {id: '24', name: 'Cream', imageUrl: "/Dairy_images/cream.jpeg", price: 220},
      {id: '25', name: 'UHT Milk', imageUrl: "/Dairy_images/UHT-milk.jpeg", price: 300},
      {id: '26', name: 'Yogurt', imageUrl: "/Dairy_images/yogurt.jpeg", price: 250},
  ],
  Oil_Ghee: [
      {id: '27', name: 'Canola Oil', imageUrl: "/Oil_images/canola.jpeg", price: 2000},
      {id: '28', name: 'Cooking Oil', imageUrl: "/Oil_images/cook.jpeg", price: 2100},
      {id: '29', name: 'Corn Oil', imageUrl: "/Oil_images/Corn.jpeg", price: 1000},
      {id: '30', name: 'Desi & Banaspati Ghee', imageUrl: "/Oil_images/desi-banaspati.jpeg", price: 500},
      {id: '31', name: 'Olive & Mustard Oil', imageUrl: "/Oil_images/olive-mustererd.jpeg", price: 300},
      {id: '32', name: 'Sunflower Oil', imageUrl: "/Oil_images/sunflower.jpeg", price: 500},
  ],
    Baking: [
      { id: 'b1', name: 'Baking Essentials', imageUrl: "/Baking_images/baking-essential.jpeg", price: 499 },
      { id: 'b2', name: 'Baking Mixes', imageUrl: "/Baking_images/baking-mixes.jpeg", price: 350 },
      { id: 'b3', name: 'Chocolate & Cocoa', imageUrl: "/Baking_images/chocolate-cocoa.jpeg", price: 600 },
      { id: 'b4', name: 'Food Colors & Essences', imageUrl: "/Baking_images/food-color.jpeg", price: 250 },
      { id: 'b5', name: 'Jelly', imageUrl: "/Baking_images/jelly.jpeg", price: 150 },
      { id: 'b6', name: 'Baking Decoration', imageUrl: "/Baking_images/baking-decoration.jpeg", price: 300 },
    ],
    Sauces: [
      { id: 's1', name: 'Achaar & Chutneys', imageUrl: "/Sauces_images/achar.jpeg", price: 200 },
      { id: 's2', name: 'Chilli Sauces', imageUrl: "/Sauces_images/chilli.jpeg", price: 180 },
      { id: 's3', name: 'Chinese Sauces', imageUrl: "/Sauces_images/chinese.jpeg", price: 220 },
      { id: 's4', name: 'Cooking Pastes', imageUrl: "/Sauces_images/cook-paste.jpeg", price: 260 },
      { id: 's5', name: 'Ketchup', imageUrl: "/Sauces_images/ketchup.jpeg", price: 170 },
      { id: 's6', name: 'Mayonnaise', imageUrl: "/Sauces_images/mayo.jpeg", price: 250 },
      { id: 's7', name: 'Pasta & Pizaa Sauces', imageUrl: "/Sauces_images/pasta.jpeg", price: 300 },
      { id: 's8', name: 'Vinegar & Lemon Juice', imageUrl: "/Sauces_images/vinegar.jpeg", price: 120 },
    ],
    Frozen: [
      { id: 'f1', name: 'Burger Patties', imageUrl: "/Frozen_images/burger.jpeg", price: 700 },
      { id: 'f2', name: 'Kabab & Kofta', imageUrl: "/Frozen_images/kabab.jpeg", price: 800 },
      { id: 'f3', name: 'Nuggets', imageUrl: "/Frozen_images/nuggets.jpeg", price: 650 },
      { id: 'f4', name: 'Parathy & Naan', imageUrl: "/Frozen_images/parathy.jpeg", price: 400 },
      { id: 'f5', name: 'Sausages & Toppings', imageUrl: "/Frozen_images/topping.jpeg", price: 550 },
    ],
    Rice_Dalain: [
      { id: 'r1', name: 'Rice', imageUrl: "/Rice/rices.jpeg", price: 1050 },
      { id: 'r2', name: 'Dalain', imageUrl: "/Rice/dal.jpeg", price: 850 },
    ],
    Home_Need: [
      { id: 'h1', name: 'Cleaning Tools', imageUrl: "/home-need/clean-tools.jpeg", price: 300 },
      { id: 'h2', name: 'Crockery', imageUrl: "/home-need/crockery.jpeg", price: 750 },
      { id: 'h3', name: 'Dust Bins', imageUrl: "/home-need/dustbins.jpeg", price: 1200 },
      { id: 'h4', name: 'Kitchen Utensils', imageUrl: "/home-need/kitchen-utensils.jpeg", price: 950 },
      { id: 'h5', name: 'Locks', imageUrl: "/home-need/locks.jpeg", price: 500 },
      { id: 'h6', name: 'Prayer & Floor Mates', imageUrl: "/home-need/prayermats.jpeg", price: 600 },
    ],
    Cleaning: [
      { id: 'c1', name: 'Bleach & Stain Removal', imageUrl: "/Cleaning_images/bleach.jpeg", price: 180 },
      { id: 'c2', name: 'Crockery', imageUrl: "/Cleaning_images/cleaning-essential.jpeg", price: 220 },
      { id: 'c3', name: 'Detergents powder & Bars', imageUrl: "/Cleaning_images/detergent.jpeg", price: 350 },
      { id: 'c4', name: 'Kitchen Needs', imageUrl: "/Cleaning_images/kitchen-needs.jpeg", price: 400 },
      { id: 'c5', name: 'Tissue Papers', imageUrl: "/Cleaning_images/tissue-papers.jpeg", price: 150 },
    ],
Personal_Care: [
{id: '1', name: 'Dental Care', imageUrl: "/Personal Car/dentalcare.jpeg", price: 300},
{id: '2', name: 'Hair Care', imageUrl: "/Personal Car/haircare.jpeg", price:  500},
{id: '3', name: 'Makeup', imageUrl: "/Personal Car/Makeup.png", price: 800},
{id: '4', name: 'Shoe Polish', imageUrl: "/Personal Car/shoepolish.jpeg", price: 400},
{id: '5', name: 'Skin Care', imageUrl: "/Personal Car/skincare.jpeg",price:  900},
],
}
const categoryData = categories; 
  return(
    <>
    <Router>
    <ScrollToTop/>
    <div className="min-h-screen flex flex-col">
    <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} categoryData={categoryData} cartCount={cart.reduce((acc, item) => acc + item.qty, 0)}/>  
    <div className="flex-grow">
    <Switch>
      <Route exact path="/" component={Home}/>
      <Route path="/aboutus" component={AboutUs}/>
      <Route path="/cart"><Cart  cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} clearCart={clearCart}/></Route>
      <Route path="/login" component={Login}/>
      <Route path="/register" component={Register}/>
      <Route
      path="/category/:categoryName"
      render={(props) => (
     <CategoryPage {...props} searchTerm={searchTerm} addToCart={addToCart} categoryData={categoryData}/>
      )}
      />
      <Route path="/contactus" component={ContactUs}/>
      <Route path="/checkout" component={Checkout}/>
      <Route path="/faqs" component={Faqs}/>
      </Switch> 
    </div>
    <Footer/>
    </div>
    </Router>
    <ToastContainer/>
    </>
  )
}
export default App;
