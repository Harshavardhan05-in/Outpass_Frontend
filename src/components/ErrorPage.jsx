import { useNavigate } from "react-router-dom";

export const ErrorPage = () => {

    const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/login")
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-blue-700 px-4">
      <div className="text-center bg-white p-10 rounded-3xl shadow-2xl max-w-md w-full animate-fadeIn">

        {/* Animated Icon */}
        <div className="text-7xl mb-4 animate-bounceSlow">🚫</div>

        {/* Error Code */}
        <h1 className="text-6xl font-extrabold text-indigo-600 mb-2">
          404
        </h1>

        {/* Message */}
        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Page Not Found
        </h2>

        <p className="text-gray-500 mb-8">
          Oops! The page you are looking for doesn’t exist or has been moved.
        </p>

        {/* Redirect Button */}
        <button
          onClick={handleRedirect}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition transform hover:scale-105"
        >
          Go to Login
        </button>
      </div>
    </div>
  );
};

