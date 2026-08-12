import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import api from "../../api/axios";
import {
  authStart,
  authSuccess,
  authFailure,
} from "../../features/auth/slice/authSlice";
import bgImg from "../../assets/images/bg.jpg"; // Ensure you have a background image for the login page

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
      {/* Logo */}
      <div className="flex items-center gap-3 mb-10">
        <img
          src="/logo.png"
          alt="AURA Logo"
          className="h-10 w-10 object-contain"
        />
        <span className="text-2xl font-serif tracking-widest text-black">
          AURA
        </span>
      </div>
      <div className="space-y-2 mb-8">
        <h2 className="text-2xl font-serif text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
    </>
  );
};

const LoginForm = () => {
  const nav = useNavigate();
  const dp = useDispatch();
  const [sP, setSP] = useState(false);
  const [em, setEm] = useState("");
  const [pw, setPw] = useState("");

  const hL = async (e) => {
    e.preventDefault();
    dp(authStart());
    try {
      const res = await api.post("/auth/login", { email: em, password: pw });
      const d = res.data;
      dp(authSuccess({ user: d.user, token: d.token }));
      nav("/dashboard");
    } catch (err) {
      dp(authFailure(err.response?.data?.message || err.message || "Login failed"));
    }
  };

  return (
    <>
      <form onSubmit={hL} className="space-y-5">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="email"
            value={em}
            onChange={(e) => setEm(e.target.value)}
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
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            placeholder="Password"
            className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-green-800 transition-colors"
            required
          />
          <button
            type="button"
            onClick={() => setSP(!sP)}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
          >
            {sP ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded border-gray-300 text-[#556B42] focus:ring-[#556B42]"
            />
            <span className="text-gray-700">Remember me</span>
          </label>
          <a href="#" className="text-[#556B42] hover:underline font-medium">
            Forgot Password?
          </a>
        </div>
        <button
          type="submit"
          className="w-full bg-[#556B42] hover:bg-[#4A5D34] text-white py-3.5 rounded-xl font-medium transition-colors mt-2"
        >
          Login
        </button>
      </form>
      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-gray-500">or continue with</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="h-5 w-5"
          />
          <span className="text-gray-700 font-medium">Google</span>
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <img
            src="https://www.svgrepo.com/show/475633/apple-color.svg"
            alt="Apple"
            className="h-5 w-5 mb-0.5"
          />
          <span className="text-gray-700 font-medium">Apple</span>
        </button>
      </div>
      <p className="text-center mt-8 text-gray-600 text-sm">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-[#556B42] hover:underline font-medium"
        >
          Sign up
        </Link>
      </p>
    </>
  );
};

const LoginPage = () => {
  return (
    <div className="flex min-h-screen w-full bg-white font-sans text-gray-800">
      <div
        className="hidden w-[45%] relative md:flex flex-col justify-center px-16 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${bgImg})` }}
      ></div>
      <Card>
        <AuthHeader
          title="Welcome Back!"
          subtitle="Login to continue your design journey"
        />
        <LoginForm />
      </Card>
    </div>
  );
};

export default LoginPage;
