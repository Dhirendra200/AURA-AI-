import { useDispatch, useSelector } from "react-redux";

import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  setUser,
} from "../slice/authSlice";

import {
  loginUser,
  registerUser,
  getProfile,
} from "../../../api/auth.api";

export const useAuth = () => {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);

  // We'll implement these methods in the next step.
  return {
    auth,
    dispatch,
    loginStart,
    loginSuccess,
    loginFailure,
    logout,
    setUser,
    loginUser,
    registerUser,
    getProfile,
  };
};