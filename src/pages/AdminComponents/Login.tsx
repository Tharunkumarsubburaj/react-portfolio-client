import { Lock, Mail, User } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { useEffect, useState } from "react";
import {
  createAdminLogin,
  fetchAdmin,
  selectAdmin,
} from "../features/adminLoginSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const adminData = useAppSelector(selectAdmin);

  const [adminForm, setAdminForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    dispatch(fetchAdmin());
  }, [dispatch]);

  console.log("Admin Data:", adminData);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const { name, value } = e.target;
    setAdminForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!adminForm.name.trim()) newErrors.name = "Name is required";
    if (!adminForm.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(adminForm.email)) {
      newErrors.email = "Invalid email format";
    }
    if (adminForm.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const adminValidate = () => {
    if (!adminData) {
      setErrors({ form: "Admin record not found. Please wait." });
      return false;
    }

    const isNameValid = adminForm.name.trim() === adminData.name;
    const isEmailValid = adminForm.email === adminData.emailid;

    if (!isNameValid || !isEmailValid) {
      setErrors({ form: "Invalid Admin Credentials." });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    if (!validate()) return;
    if (!adminValidate()) return;
    try {
      await dispatch(createAdminLogin(adminForm)).unwrap();
      navigate("/admin/dashboard");
    } catch (error) {
      console.error("Error during admin login:", error);
      setErrors({ form: "Login failed. Please check your credentials." });
    }
  };

  return (
    <section className=" bg-darkGray/95 min-h-screen flex flex-col justify-center items-center ">
      <div className=" bg-lightGray/10 border border-lightGray/50 p-[2%] rounded-xl shadow-lg w-full max-w-lg flex flex-col space-y-4 ">
        <h1 className=" text-brownOrange/80 font-bold text-4xl text-center ">
          Admin Login
        </h1>
        {errors.form && (
          <p className="text-red-500 text-center bg-red-500/10 py-2 rounded-lg text-sm">
            {errors.form}
          </p>
        )}
        <form className=" flex flex-col space-y-3 " onSubmit={handleSubmit}>
          <div className=" flex flex-col space-y-2 ">
            <label htmlFor="email" className=" text-lg ">
              Name
            </label>
            <div className=" flex space-x-2 bg-lightGray/10 border border-lightGray/50 w-full rounded-4xl ">
              <div className=" bg-brownOrange/80 p-[2.5%] rounded-full flex items-center justify-center ">
                <User className=" h-5 w-5 text-lightGray/90 " />
              </div>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                value={adminForm.name}
                onChange={handleChange}
                placeholder="Enter Your Name"
                className=" w-full outline-0  focus:border-brownOrange/80 transition-all duration-700 ease-in-out "
              />
            </div>
            {errors.name && (
              <span className="text-red-500 text-xs ml-2">{errors.name}</span>
            )}
          </div>
          <div className=" flex flex-col space-y-2 ">
            <label htmlFor="email" className=" text-lg ">
              Email Id
            </label>
            <div className=" flex space-x-2 bg-lightGray/10 border border-lightGray/50 w-full rounded-4xl ">
              <div className=" bg-brownOrange/80 p-[2.5%] rounded-full flex items-center justify-center ">
                <Mail className=" h-5 w-5 text-lightGray/90 " />
              </div>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={adminForm.email}
                onChange={handleChange}
                placeholder="Enter Your Email Id"
                className=" w-full outline-0  focus:border-brownOrange/80 transition-all duration-700 ease-in-out "
              />
            </div>
            {errors.email && (
              <span className="text-red-500 text-xs ml-2">{errors.email}</span>
            )}
          </div>
          <div className=" flex flex-col space-y-2 ">
            <label htmlFor="password" className=" text-lg ">
              Password
            </label>
            <div className=" flex space-x-2 bg-lightGray/10 border border-lightGray/50 w-full rounded-4xl ">
              <div className=" bg-brownOrange/80 p-[2.5%] rounded-full flex items-center justify-center ">
                <Lock className=" h-5 w-5 text-lightGray/90 " />
              </div>
              <input
                type="password"
                id="password"
                name="password"
                autoComplete="current-password"
                value={adminForm.password}
                onChange={handleChange}
                placeholder="Enter Your Password"
                className=" w-full outline-0  focus:border-brownOrange/80 transition-all duration-700 ease-in-out "
              />
            </div>
            {errors.password && (
              <span className="text-red-500 text-xs ml-2">
                {errors.password}
              </span>
            )}
          </div>
          <button
            type="submit"
            className=" bg-brownOrange/80 hover:bg-brownOrange mx-auto mt-[4%] text-white/80 w-1/2 font-semibold py-2 rounded-2xl transition-all duration-700 ease-in-out "
          >
            Login
          </button>
        </form>
      </div>
    </section>
  );
}
