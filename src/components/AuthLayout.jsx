import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="flex h-screen flex-col bg-gray-900 scheme-dark">
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">

        {/* LOGO — only rendered once */}
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <img
            alt="logo"
            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
            className="mx-auto h-10 w-auto"
          />
        </div>

        {/* FORM AREA — this is what changes */}
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <Outlet />
        </div>

      </div>
    </div>
  );
}