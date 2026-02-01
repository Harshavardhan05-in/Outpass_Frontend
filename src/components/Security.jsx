import { useState } from "react";
import { getOfficerData, postOfficerData } from "../services/apiservices";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

export const Security = () => {

  const navigate = useNavigate();

    const params = useParams();
  
      const[loading,setLoading] = useState(false);
    const[offData,setOffData] = useState({})
  

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    isAdmin: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log(formData);
    // TODO: connect backend API
    try {
        const res = await postOfficerData(formData);
        console.log(res);
        if(res.status==201){
          navigate(`/home/${offData.username}`)
        }
    } catch (error) {
        console.log(error);
    }

  };
   
  
      const getOffierDatailsFromDb = async(id) => {
        try {
            const res = await getOfficerData(id);
            console.log(res);
            if(res.status==201){
              setOffData(res.data);
              setLoading(false);
            }
        } catch (error) {
            console.log(error);
  
        }
      }
  
      useEffect(()=>{
        getOffierDatailsFromDb(params.id);
      },[])
  
  
  
  
      if(loading){
        return <h1> LOAIDNG..............</h1>
      }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 px-4">
      {/* Glassmorphism Card */}
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Security Registration
        </h2>
        <p className="text-center text-gray-500 mb-6 text-sm">
          Register a security officer account
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter username"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter password"
            />
          </div>

          {/* Is Admin */}
          <div className="flex items-center justify-between bg-gray-100 rounded-xl px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-gray-700">Admin Access</p>
              <p className="text-xs text-gray-500">Grant administrative privileges</p>
            </div>
            <input
              type="checkbox"
              name="isAdmin"
              checked={formData.isAdmin}
              onChange={handleChange}
              className="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-md"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}