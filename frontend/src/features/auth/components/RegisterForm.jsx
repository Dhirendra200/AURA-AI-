import { useState } from "react";
import { Mail, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useDispatch } from "react-redux";
import toast from "react-hot-toast";

import { registerSchema } from "../validation/authSchema";
import { registerUser } from "../api/auth.api";

import { authStart, authSuccess, authFailure } from "../slice/authSlice";

import Input from "../../../components/ui/Input";
import PasswordInput from "../../../components/ui/PasswordInput";
import Button from "../../../components/ui/Button";

const RegisterForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (formData) => {
    try {
      setLoading(true);

      dispatch(authStart());

      const response = await registerUser(formData);

      dispatch(
        authSuccess({
          user: response.user,
          token: response.token,
        }),
      );

      toast.success("Account created successfully!");

      navigate("/dashboard");
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed.";

      dispatch(authFailure(message));

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Full Name"
        placeholder="Enter your full name"
        leftIcon={<User size={18} />}
        error={errors.fullName?.message}
        {...register("fullName")}
      />

      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        leftIcon={<Mail size={18} />}
        error={errors.email?.message}
        {...register("email")}
      />

      <PasswordInput
        label="Password"
        placeholder="Create a password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />

      <PasswordInput
        label="Confirm Password"
        placeholder="Confirm your password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register("confirmPassword")}
      />

      <Button type="submit" fullWidth loading={loading}>
        Create Account
      </Button>

      <p className="text-center text-sm text-[var(--text-secondary)]">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-[var(--primary)] hover:underline"
        >
          Sign In
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;
