import React from "react";
import Header from "./Header";
import { checkValidData, } from "../utils/validation";
import { useRef } from "react";

const Login = () => {
  const [signInForm, setSignInForm] = React.useState(true);
  const [errormsg, setErrormsg] = React.useState(null);

  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);
  
  const handleButtonClick = () => {
    checkValidData(email.current.value, password.current.value, name.current.value);

    const error = checkValidData(email.current.value, password.current.value, name.current.value);
    setErrormsg(error);
  };

  const toggleSignInForm = () => {
    setSignInForm(!signInForm);
  };
  return (
    <div className="relative min-h-screen">
      <Header />

      <div className="absolute top-0 left-0 w-full h-full z-0">
        <img
          src="https://images.openai.com/static-rsc-4/n2qUS6BH9Ll-9Q58I9D1Ziat4ENHLaDW6euNYYgkunrQKLIOK4LPNqEhNLy0Fe95Zpu1IvPxQiV3PeSSvHN9m2GbWsEhUjWT_32Gfl3xcMpi_Mtb22rfZsAbwgPiNvpUr2dG7QyjU9fX14Yeqh5Ml0evA9F_SZ6RgyU22CJbPovJKZo-uF2dNIdsd5Im6kpX?purpose=fullsize"
          alt="Netflix Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-black/60 z-[1]"></div>

      <div className="relative z-10 flex justify-center items-center min-h-screen">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="bg-black/75 p-12 rounded-lg flex flex-col w-96"
        >
          <h1 className="text-white text-3xl font-bold mb-6">
            {signInForm ? "Sign In" : "Sign Up"}
          </h1>

          <input
            ref={email}
            type="text"
            placeholder="Email address"
            className="p-3 mb-4 bg-gray-700 text-white rounded"
          />

          {!signInForm && (
            <input
              ref={name}
              type="text"
              placeholder="Full Name"
              className="p-3 mb-4 bg-gray-700 text-white rounded"
            />
          )}

          <input
            ref={password}
            type="password"
            placeholder="Password"
            className="p-3 mb-6 bg-gray-700 text-white rounded"
          />
          <p className="text-red-500 text-lg py-4">{errormsg}</p>
          <button
            type="submit"
            className="p-3 bg-red-600 text-white rounded-md hover:bg-red-700"
            onClick={handleButtonClick}
          >
            {signInForm ? "Sign In" : "Sign Up"}
          </button>
          <p
            className="text-gray-400 text-sm mt-4 cursor-pointer"
            onClick={toggleSignInForm}
          >
            {signInForm
              ? "New to Netflix? Sign Up"
              : "Already have an account? Sign In"}
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
