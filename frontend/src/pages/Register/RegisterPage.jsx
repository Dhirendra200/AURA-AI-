import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import registerbgImg from "../../assets/images/registerbg.jpg"; // Ensure you have a background image for the register page

const Card = ({ children }) => {
  return (
    <div className="flex w-full md:w-[55%] flex-col items-center justify-center p-8 lg:p-12">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
};

const AuthHeader = ({ title, subtitle }) => {
  return (
    <>
      <div className="flex items-center gap-3 mb-12">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 5C20 5 12 15 12 22C12 26.4183 15.5817 30 20 30C24.4183 30 28 26.4183 28 22C28 15 20 5 20 5Z"
            stroke="#B8945A"
            strokeWidth="1.5"
          />
          <path
            d="M12 22C12 22 5 20 5 15C5 10 12 10 12 10C12 10 12 15 12 22Z"
            stroke="#B8945A"
            strokeWidth="1.5"
          />
          <path
            d="M28 22C28 22 35 20 35 15C35 10 28 10 28 10C28 10 28 15 28 22Z"
            stroke="#B8945A"
            strokeWidth="1.5"
          />
        </svg>
        <h1 className="text-3xl tracking-widest font-serif text-black">AURA</h1>
      </div>
      <h2 className="text-4xl font-serif text-black mb-3">{title}</h2>
      <p className="text-gray-500 mb-8">{subtitle}</p>
    </>
  );
};

const RegisterForm = () => {
  const nav = useNavigate();
  const [sP, setSP] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const hR = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fullName, email, password }),
      });
      const d = await res.json();

      if (res.ok) {
        // Fast redirect to login page without triggering loading states
        nav("/login");
      } else {
        setErrorMsg(d.message || "Registration failed");
      }
    } catch (err) {
      setErrorMsg(err.message || "Something went wrong");
    }
  };

  return (
    <>
      <form onSubmit={hR} className="space-y-5">
        {errorMsg && (
          <div className="p-3 text-sm text-red-600 bg-red-50 rounded-xl">
            {errorMsg}
          </div>
        )}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <User className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-green-800 transition-colors"
            required
          />
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-green-800 transition-colors"
            required
          />
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Lock className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type={sP ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 characters)"
            className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-green-800 transition-colors"
            required
            minLength={6}
          />
          <button
            type="button"
            onClick={() => setSP(!sP)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
          >
            {sP ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        <button
          type="submit"
          className="w-full bg-[#556B42] hover:bg-[#4A5D34] text-white py-3.5 rounded-xl font-medium transition-colors mt-2"
        >
          Create Account
        </button>
      </form>
      <p className="text-center mt-8 text-gray-600 text-sm">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-[#556B42] hover:underline font-medium"
        >
          Log in
        </Link>
      </p>
    </>
  );
};

const RegisterPage = () => {
  return (
    <div className="flex min-h-screen w-full bg-white font-sans text-gray-800">
      <div
        className="hidden w-[45%] relative md:flex flex-col justify-center px-16 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${registerbgImg})` }}
      ></div>
      <Card>
        <AuthHeader
          title="Create Your Account"
          subtitle="Join AURA and start designing beautiful interiors with AI."
        />
        <RegisterForm />
      </Card>
    </div>
  );
};

export default RegisterPage;
