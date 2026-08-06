import { useState } from "react";
import { Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import { loginSchema } from "../validation/authSchema";
import { loginUser } from "../api/auth.api";

import { authStart, authSuccess, authFailure } from "../slice/authSlice";

import Input from "../../../components/ui/Input";
import PasswordInput from "../../../components/ui/PasswordInput";
import Button from "../../../components/ui/Button";

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (formData) => {
    try {
      setLoading(true);

      dispatch(authStart());

      const response = await loginUser(formData);

      dispatch(
        authSuccess({
          user: response.user,
          token: response.token,
        }),
      );

      toast.success("Welcome back!");

      navigate("/dashboard");
    } catch (error) {
      const message =
        error.response?.data?.message || "Login failed. Please try again.";

      dispatch(authFailure(message));

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        autoComplete="email"
        leftIcon={<Mail size={18} />}
        error={errors.email?.message}
        {...register("email")}
      />

      <PasswordInput
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register("password")}
      />

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-[var(--text-secondary)]">
          <input type="checkbox" className="rounded" />
          Remember me
        </label>

        <button
          type="button"
          className="font-medium text-[var(--primary)] hover:underline"
        >
          Forgot Password?
        </button>
      </div>

      <Button type="submit" fullWidth loading={loading}>
        Sign In
      </Button>

      <p className="text-center text-sm text-[var(--text-secondary)]">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="font-semibold text-[var(--primary)] hover:underline"
        >
          Create Account
        </Link>
      </p>
    </form>
  );
};

export default LoginForm;
