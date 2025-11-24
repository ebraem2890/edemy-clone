import React, { useState } from 'react'

const LoginPopup = () => {

    const [currState, setCurrState] = useState("Login")

  return (
    <div className="absolute z-10 bg-black/60 grid">
  <form className="place-self-center w-[max(23vw,330px)] text-gray-500 bg-white flex flex-col gap-6 p-6 rounded-lg text-sm animate-[fadeIn_0.5s]">
    
    <div className="flex justify-between items-center text-black">
      <h2>{currState}</h2>
    </div>

    <div className="flex flex-col gap-5">
      {currState === "Login" ? null : (
        <input
          type="text"
          placeholder="Your name"
          required
          className="outline-none border border-[#c9c9c9] p-2.5 rounded"
        />
      )}

      <input
        type="email"
        placeholder="Your email"
        required
        className="outline-none border border-[#c9c9c9] p-2.5 rounded"
      />

      <input
        type="password"
        placeholder="Password"
        required
        className="outline-none border border-[#c9c9c9] p-2.5 rounded"
      />
    </div>

    <button className="border-none p-2.5 rounded text-white bg-[tomato] text-[15px] cursor-pointer">
      {currState === "Sign Up" ? "Create account" : "Login"}
    </button>

    <div className="flex items-start gap-2 mt-[-15px]">
      <input type="checkbox" required className="mt-1" />
      <p>By continuing, I agree to the terms of use & privacy policy.</p>
    </div>

    {currState === "Login" ? (
      <p>
        Create a new account?{" "}
        <span
          className="text-[tomato] font-medium cursor-pointer"
          onClick={() => setCurrState("Sign Up")}
        >
          Click here
        </span>
      </p>
    ) : (
      <p>
        Already have an account?{" "}
        <span
          className="text-[tomato] font-medium cursor-pointer"
          onClick={() => setCurrState("Login")}
        >
          Login here
        </span>
      </p>
    )}
  </form>
</div>
  )
}
export default LoginPopup