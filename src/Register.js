import React, {useState} from 'react';
import { Link } from 'react-router-dom';
const Register = () => {
    const [formData, setFormData] = useState({username : "",phone_no: "", email: "", password: ""})
    const [error, setError] = useState("");
    const handleChange = (e) => {
        const {name ,value} = e.target;
        setFormData({
            ...formData,
            [name]: value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault();
    
     if(!formData.username || !formData.phone_no || !formData.email || !formData.password ){
        setError("All fields are required");
        return;
     }
     setError("");
     setFormData({
        username: "",
        phone_no: "",
        email: "",
        password: ""  
     })
    }
    return (
        <div className=" w-full md:w-2/5 md:mx-auto mt-56 md:mt-40 p-10 mb-20 bg-black rounded-lg shadow-lg text-white">
          <h2 className="text-2xl font-bold text-center mb-6">Sign Up</h2>

          {error && <p className="text-white text-center mb-4">{error}</p>}
    
          <form onSubmit={handleSubmit} className="space-y-6 mt-10">
            <div>
              <label htmlFor="username" className="block text-lg text-white">
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full p-3 rounded-md focus:outline-none focus:ring-2 text-black"
                placeholder="Enter your username"
                required
              />
            </div>
            <div>
              <label htmlFor="phone_no" className="block text-lg text-white">
                Phone
              </label>
              <input
                type="text"
                id="phone_no"
                name="phone_no"
                value={formData.phone_no}
                onChange={handleChange}
                className="w-full p-3 rounded-md focus:outline-none focus:ring-2 text-black"
                placeholder="Enter your phone no"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-lg text-white">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-md focus:outline-none focus:ring-2 text-black"
                placeholder="Enter your Email"
                required
              />
            </div>
    
            <div>
              <label htmlFor="password" className="block text-lg text-white">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3  rounded-md focus:outline-none focus:ring-2 text-black"
                placeholder="Enter your password"
                required
              />
            </div>
    
            <div>
              <button
                type="submit"
                className="w-full py-3 bg-red-600 text-white rounded-md
                 hover:bg-red-700 focus:outline-none focus:ring-2"
              >
                Register
              </button>
        </div>
        <div className='text-white'>Already have an account? <Link to="/login">Login</Link></div>
    </form>
   </div>
    )
}
export default Register