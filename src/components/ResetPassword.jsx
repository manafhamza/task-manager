import { useState } from "react";

export default function ResetPassword () {
    const [message, setMessage] = useState('');
    const handleReset = (e) => {
        e.preventDefault();
    }
    return (
           <>
        <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">Reset Password</h2>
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
                  autoComplete="off"
                  className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                onClick={handleReset}
              >
                Send Reset Password Link
              </button>
            </div>
          </form>

          {/* <p className="mt-10 text-center text-sm/6 text-gray-400">
            Already have an account?{' '}
             
              <Link className="font-semibold text-indigo-400 hover:text-indigo-300" to="/login" > Login</Link>
            
          </p> */}
        </div>
    </>
    );
}