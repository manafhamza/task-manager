import { useState } from "react";
import { Link } from "react-router-dom";
import { register } from "../api/auth";
export default function Register () {

    const [message, setMessage] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPasswod] = useState('');
    const [emailMessage, setEmailMessage] = useState('');
    const [emailError, setEmailError] = useState(false);
    
    const [passwordError, setPasswordError] = useState(false);
    const [confirmPasswordError, setConfirmPasswordError] = useState(false);
    
    const [passwordMessage, setPasswordMessage] = useState('');
    const [passwordValid, setPasswordValid] = useState(false);
    
    const [matchPassword, setMatchPassword] = useState(false);
    const [showLoginMessage, setShowLoginMessage] = useState(false);

    const [name, setName] = useState('');
    const [nameError, setNameError] = useState(false);

    const nameChange = (value) => {
        setName(value);
    }

    const emailChange = (value) => {
        setEmail(value); 
    }

    const passwordChange = (value) => {
        setPassword(value);
    }
    
    const confirmPasswordChange = (value) => {
        setConfirmPasswod(value);
    }

    const handleRegister = (e) => {
        e.preventDefault();

        if (!name) {
            setNameError(true);
        } else {
            setNameError(false);
        }

        if (!email) {
            setEmailMessage('Email is Mandatory');
            setEmailError(true);

        } else {
            if (isValidEmail(email)) {
            //     // const loginTo = login(email, password, setMessage);
                setEmailError(false);
            } else {
                setEmailMessage('Invalid Email ID');
                setEmailError(true);
            }
        }
        
        if (!password) {
            setPasswordMessage('Password is Mandatory');
            setPasswordError(true);
        } else {
            setPasswordError(false);
        }

        if (password !== confirmPassword) {
        setPasswordMessage('Password is Mandatory');

            setConfirmPasswordError(true);
        } else {
            setConfirmPasswordError(false);
        }

        if (password === confirmPassword) {
            setMatchPassword(true);
        } else {
            setMatchPassword(false);
        }

        if (matchPassword && password.length && password.length < 6) {
            setPasswordMessage('Password should be minimum 6 characters');
            setPasswordError(true);
            setPasswordValid(false);
        } else {
            setPasswordValid(true);
        }
        

        
        if (name && email && email.length &&   password && password.length  && passwordValid ) {
            const reg = register (name, email, password, setMessage, setShowLoginMessage);
            console.log(reg);
        }
        
    }


    const isValidEmail = (email) => {
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
    };

    return (
        <>
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Create an Account</h2>
        <div className="text-center mt-4 text-red-500">{message}</div>
        { showLoginMessage && (<div className="text-center text-green-500">Account has been created. <Link className="text-blue-500" to="/login">Login</Link> now</div>)}
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        
            
          
          <form  className="space-y-6">

            <div>
              <label htmlFor="name" className="block text-sm/6 font-medium text-gray-100">
                Name
              </label>
              <div className="mt-2">
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="off"
                  onInput={(e) => nameChange (e.target.value.trim())}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              { nameError && (<div className="text-red-500 mt-1 text-sm"> Name is Mandatory </div>) }

            </div>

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
                  autoComplete="off"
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
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="off"
                  onInput={(e) => passwordChange (e.target.value.trim())}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              { passwordError && (<div className="text-red-500 mt-1 text-sm"> {passwordMessage} </div>) }
            
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">
                  Confirm Password
                </label>
                <div className="text-sm">
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="confirm-password"
                  name="confirmpassword"
                  type="password"
                  required
                  autoComplete="off"
                  onInput={(e) => confirmPasswordChange (e.target.value.trim())}
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
              { confirmPasswordError && (<div className="text-red-500 mt-1 text-sm">  Password doesn't Match </div>) }
            
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                onClick={handleRegister}
              >
                Create Account
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            Already have an account?{' '}
             
              <Link className="font-semibold text-indigo-400 hover:text-indigo-300" to="/login" > Login</Link>
            
          </p>
        </div>
    </>
    );
}