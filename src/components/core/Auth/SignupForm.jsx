
import { useState } from "react";
import { toast } from "react-hot-toast";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { sendotp } from "../../../services/operations/authAPI";
import { setSignupData } from "../../../slices/authSlice";
import { ACCOUNT_TYPE } from "../../../utils/constants";
import Tab from "../../common/Tab";

function SignupForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Student or instructor
  const [accountType, setAccountType] = useState(ACCOUNT_TYPE.STUDENT);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { firstName, lastName, email, password, confirmPassword } = formData;

  // Handle input fields
  const handleOnChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle form submission
  const handleOnSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords Do Not Match");
      return;
    }

    const signupData = {
      ...formData,
      accountType,
    };

    // Setting signup data to state
    // To be used after OTP verification
    dispatch(setSignupData(signupData));

    // Send OTP to user for verification
    dispatch(sendotp(formData.email, navigate));

    // Reset
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    setAccountType(ACCOUNT_TYPE.STUDENT);
  };

  // Data to pass to Tab component
  const tabData = [
    {
      id: 1,
      tabName: "Student",
      type: ACCOUNT_TYPE.STUDENT,
    },
    {
      id: 2,
      tabName: "Instructor",
      type: ACCOUNT_TYPE.INSTRUCTOR,
    },
  ];

  const inputClasses = `
    w-full rounded-xl border border-[#51463E]
    bg-[#29231F] p-3 text-[#FFF7F0]
    placeholder:text-[#8F8176]
    outline-none transition-all duration-200
    focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/20
  `;

  const labelClasses = "mb-2 text-sm font-medium text-[#E8DCD2]";

  return (
    <div className="w-full">
      {/* Account Type Tab */}
      <div className="mb-6">
        <Tab
          tabData={tabData}
          field={accountType}
          setField={setAccountType}
        />
      </div>

      {/* Signup Form */}
      <form
        onSubmit={handleOnSubmit}
        className="flex w-full flex-col gap-y-5"
      >
        {/* First Name and Last Name */}
        <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
          <label className="w-full">
            <p className={labelClasses}>
              First Name <sup className="text-[#F47721]">*</sup>
            </p>

            <input
              required
              type="text"
              name="firstName"
              value={firstName}
              onChange={handleOnChange}
              placeholder="Enter first name"
              className={inputClasses}
            />
          </label>

          <label className="w-full">
            <p className={labelClasses}>
              Last Name <sup className="text-[#F47721]">*</sup>
            </p>

            <input
              required
              type="text"
              name="lastName"
              value={lastName}
              onChange={handleOnChange}
              placeholder="Enter last name"
              className={inputClasses}
            />
          </label>
        </div>

        {/* Email */}
        <label className="w-full">
          <p className={labelClasses}>
            Email Address <sup className="text-[#F47721]">*</sup>
          </p>

          <input
            required
            type="text"
            name="email"
            value={email}
            onChange={handleOnChange}
            placeholder="Enter email address"
            className={inputClasses}
          />
        </label>

        {/* Password Fields */}
        <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
          {/* Create Password */}
          <label className="relative w-full">
            <p className={labelClasses}>
              Create Password <sup className="text-[#F47721]">*</sup>
            </p>

            <input
              required
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              onChange={handleOnChange}
              placeholder="Enter Password"
              className={`${inputClasses} pr-11`}
            />

            <span
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-[42px] z-[10] cursor-pointer text-[#B9A99C] transition-colors hover:text-[#F47721]"
            >
              {showPassword ? (
                <AiOutlineEyeInvisible fontSize={22} />
              ) : (
                <AiOutlineEye fontSize={22} />
              )}
            </span>
          </label>

          {/* Confirm Password */}
          <label className="relative w-full">
            <p className={labelClasses}>
              Confirm Password <sup className="text-[#F47721]">*</sup>
            </p>

            <input
              required
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={confirmPassword}
              onChange={handleOnChange}
              placeholder="Confirm Password"
              className={`${inputClasses} pr-11`}
            />

            <span
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-3 top-[42px] z-[10] cursor-pointer text-[#B9A99C] transition-colors hover:text-[#F47721]"
            >
              {showConfirmPassword ? (
                <AiOutlineEyeInvisible fontSize={22} />
              ) : (
                <AiOutlineEye fontSize={22} />
              )}
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="
            mt-3 w-full rounded-xl bg-[#F47721]
            px-3 py-3 font-semibold text-white
            shadow-md shadow-[#F47721]/10
            transition-all duration-200
            hover:bg-[#E56513] hover:shadow-lg
            active:scale-[0.98]
          "
        >
          Create Account
        </button>
      </form>
    </div>
  );
}

export default SignupForm;
