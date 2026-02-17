import React, { useState } from "react";

const Login = () => {
  const [islogin, setIsLogin] = useState(true);

  return (
    <div className="h-screen w-full flex justify-center items-center bg-gradient-to-r from-blue-400 to-green-400">
      <div className="bg-gradient-to-r from-gray-400 to-gray-100 p-10 h-150 w-110 rounded-2xl shadow-2xl flex flex-col justify-center gap-10 items-center">
        <div className="text-black font-bold underline text-4xl">
          {islogin ? "Login" : "Sign Up"}
        </div>

        <div className="flex justify-between px-5 bg-white py-2 rounded-2xl w-full">
          <div
            onClick={() => setIsLogin(true)}
            className={` ${islogin ? "bg-blue-500 font-bold" : " "} font-medium text-md px-13 py-3 rounded-2xl cursor-pointer transition-all duration-700
              `}
          >
            Login
          </div>
          <div
            onClick={() => setIsLogin(false)}
            className={`${!islogin ? "bg-blue-500 font-bold" : " "} font-medium text-md px-13 py-3 rounded-2xl cursor-pointer transition-all duration-300
              `}
          >
            Sign Up
          </div>
        </div>

        <form>
          {!islogin && (
            <div className="bg-white rounded-2xl w-70 p-3 flex">
              <h1 className="mr-1 text-lg">
                <i class="ri-map-pin-user-fill"></i>
              </h1>
              <input
                className="border-none outline-none pl-3"
                placeholder="Name"
                type="text"
              />
            </div>
          )}
        </form>

        <form className="bg-white rounded-2xl w-70 p-3 flex">
          <h1 className="mr-1 text-lg">
            <i class="ri-mail-line"></i>
          </h1>
          <input
            className="border-none pl-3 outline-none"
            placeholder="Email"
            type="email"
          />
        </form>

        <form className="bg-white rounded-2xl w-70 p-3 flex">
          <h1 className="mr-1 text-lg">
            <i class="ri-lock-password-line"></i>
          </h1>
          <input
            className="border-none pl-3 outline-none"
            placeholder="Password"
            type="password"
          />
        </form>

        <div className="flex flex-col justify-center gap-4">

          <button className="px-13 py-3 font-semibold text-md rounded-2xl bg-blue-600 cursor-pointer">
            {islogin ? "Login" : "Sign Up"}
          </button>

          <div className="w-full flex flex-col items-start">
            {islogin && (
              <div className="text-sm font-semibold px-10">
                Forgot Password?
                <span className="text-blue-700 cursor-pointer">
                  {" "}
                  Click Here!
                </span>
              </div>
            )}
          </div>

          <div>
            <h5 className="text-sm font-semibold">
              {islogin ? "Didn't Have Account ?" : "Already Have A Account ?"}
              <a
                href="#"
                className="text-blue-700 cursor-pointer"
                onClick={(e) => setIsLogin(!islogin)}
              >
                {islogin ? " Sign Up Now" : " Login Now"}
              </a>
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
