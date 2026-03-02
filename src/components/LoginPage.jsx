import { Link } from "react-router-dom";

import { login } from "../api/auth";
import Register from "./Register";
import ResetPassword from "./Register";
import { useState } from "react";

 

export default function LoginPage() {

  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const [message, setMessage] = useState('');

  const [emailMessage, setEmailMessage] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
 
      if (!email) {
         setEmailMessage('Email is Mandatory');
         setEmailError(true);

      } if (!password) {
        setPasswordError(true);
      } 
      
      if (email && email.length &&   password && password.length ) {
        if (isValidEmail(email)) {
          const loginTo = login(email, password, setMessage);
          setEmailError(false);
        } else {
          setEmailMessage('Invalid Email ID');
          setEmailError(true);
        }
      }
    
  }

  const emailChange = (value) => {
    if (!value) {
      setEmailMessage('Email is Mandatory');
      setEmailError(true);
    } else {
      setEmail(value);
      setEmailError(false)
    }
  }

  const passwordChange = (value) => {
      
      if (!value) {
        setPasswordError(true);
      } else {
        setPassword(value);
        setPasswordError(false);
      }
  }


  const isValidEmail = (email) => {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
  };

  return (
    <>
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Sign in to your account</h2>
        <div className="text-center mt-4 text-red-500">{message}</div>
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          
          <form  className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">
                Email address
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  onInput={(e) => emailChange (e.target.value.trim())}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              { emailError && (<div className="text-red-500 mt-1 text-sm"> {emailMessage} </div>) }
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                  Password
                </label>
                <div className="text-sm">
                   
                    <Link className="font-semibold text-indigo-400 hover:text-indigo-300" to="/reset-password"  > Forgot password? </Link>
                   
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  onChange={(e) => passwordChange(e.target.value.trim())}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              { passwordError && (<div className="text-red-500 mt-1 text-sm"> Password is Mandatory </div>) }

            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                onClick={handleLogin}
              >
                Sign in
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Not a member?{' '}
             
              <Link className="font-semibold text-indigo-400 hover:text-indigo-300" to="/register" > Create an Account</Link>
            
          </p>
        </div>
    </>
  )
}