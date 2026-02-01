import { useState } from "react"
import { verifyLogin } from "../services/apiservices";
import { useNavigate } from "react-router-dom";

export const Login = () => {

    const naviagte = useNavigate();

    const[inputValue,setInputValue] = useState({
        username:"",
        password:""
    })

    const handleInputChange = (e) => {
        const{name,value} = e.target;

        setInputValue((prev)=>{return {...prev,[name]:value}})
    }


const handleFormSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await verifyLogin(inputValue);

    console.log(res);
    if (res.status === 201) {
      // ✅ STORE TOKEN
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userName", res.data.username);

      // ✅ NAVIGATE SAFELY
      naviagte(`/home/${res.data.username}`);
    }

  } catch (error) {
    if (
      error.response &&
      (error.response.status === 400 || error.response.status === 404)
    ) {
      alert("Invalid Details");
      setInputValue({ username: "", password: "" });
    }
  }
};


    return (
         <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://media.telanganatoday.com/wp-content/uploads/2023/05/RGUKT-Basar.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Login Card */}
      <form
        onSubmit={handleFormSubmit}
        className="relative z-10 bg-white/95 w-[420px] rounded-2xl p-8 shadow-2xl"
      >
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
          Employee Login
        </h1>

        <label className="block text-gray-700 font-semibold mb-2">
          Username
        </label>
        <input
          type="text"
          required
          placeholder="username"
          name="username"
          value={inputValue.username}
          onChange={(e)=>handleInputChange(e)}
          className="w-full p-3 border rounded-lg mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <label className="block text-gray-700 font-semibold mb-2">
          Password
        </label>
        <input
          type="password"
          required
          placeholder="••••••"
          name="password"
          value={inputValue.password}
          onChange={(e)=>handleInputChange(e)}
          className="w-full p-3 border rounded-lg mb-8 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Login
        </button>
      </form>
    </div>
    )
}