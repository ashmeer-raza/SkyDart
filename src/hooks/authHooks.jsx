import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addUser } from "../features/authSlice";

export const useAuth = () => {
  let navigate = useNavigate();
  let dispatch = useDispatch();

  const [registerUser, setRegisterUser] = useState(
    JSON.parse(localStorage.getItem("registerUser")) || [],
  );
  //   const [loginUser, setLoginUser] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const registerForm = (data) => {
    console.log(data);
    let arr = [...registerUser, data];
    setRegisterUser(arr);
    localStorage.setItem("registerUser", JSON.stringify(arr));
    toast.success("Register Successful");
  };

  const loginForm = (data) => {
    let user = registerUser.find((val) => {
      return val.email === data.email && val.password === data.password;
    });

    if (!user) {
      toast.error("Invalid");
      return;
    }

    dispatch(addUser(user));
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    toast.success("Login Successful");
    reset();
  };

  return {
    navigate,
    register,
    handleSubmit,
    errors,
    registerForm,
    loginForm,
  };
};
