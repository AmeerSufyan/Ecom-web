import React, {useState} from 'react';
import { Link } from 'react-router-dom';
const Login = () => {
    const [formData, setFormData] = useState({username : "",password: ""})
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
    
     if(!formData.username || !formData.password){
        setError("Both fields are required");
        return;
     }
     setError("");
     setFormData({
        username: "",
        password: ""
     })
    }
    return (
        <div className="w-full md:w-2/5 md:mx-auto mt-56 md:mt-40 p-10 mb-20 bg-black rounded-lg shadow-lg text-white">
          <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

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
                Log In
              </button>
        </div>
        <div className='text-white'>Don't have an account? <Link to="/register">Signup</Link></div>
        <div className='text-white flex items-end'><Link to="/register">Forget Password</Link></div>
    </form>
   </div>
    )
}
export default Login