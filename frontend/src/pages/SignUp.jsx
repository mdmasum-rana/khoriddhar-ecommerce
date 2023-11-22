import React from "react";

export default function SignUp() {
  return (
    <div className="p-3 max-w-7xl mx-auto">
      <h1 className="text-3xl text-center font-semibold my-5">
        <span className=" text-slate-700">Create a new</span>
        <span className="text-slate-500"> account</span>
      </h1>
      <form className="flex flex-col gap-4 items-center">
        <div className="flex flex-col gap-1 w-1/2 sm:w-8/12">
          <label
            htmlFor="name"
            className="block text-lg font-medium text-slate-700"
          >
            Name
          </label>

          <input
            type="name"
            name="name"
            id="name"
            placeholder="Ex: john doe"
            className="shadow-sm border outline-none p-3 hover:shadow-2xl"
          />
        </div>

        <div className="flex flex-col gap-1 w-1/2 sm:w-8/12">
          <label
            htmlFor="username"
            className="block text-lg font-medium text-slate-700"
          >
            Username
          </label>

          <input
            type="username"
            name="username"
            id="username"
            placeholder="Ex: john_doe"
            className="shadow-sm border outline-none p-3 hover:shadow-2xl"
          />
        </div>

        <div className="flex flex-col gap-1 w-1/2 sm:w-8/12">
          <label
            htmlFor="email"
            className="block text-lg font-medium text-slate-700"
          >
            Email
          </label>

          <input
            type="email"
            name="email"
            id="email"
            placeholder="Ex: johndoe@domain.com"
            className="shadow-sm border outline-none p-3 hover:shadow-2xl"
          />
        </div>

        <div className="flex flex-col gap-1 w-1/2 sm:w-8/12">
          <label
            htmlFor="password"
            className="block text-lg font-medium text-slate-700"
          >
            Password
          </label>

          <input
            type="password"
            name="password"
            id="password"
            placeholder="Ex: minimum 8 characters"
            className="shadow-sm border outline-none p-3 hover:shadow-2xl"
          />
        </div>

        <button
          className="w-1/3 sm:w-7/12 shadow-sm bg-gray-700 rounded-sm mt-1  text-white uppercase
         border p-3 hover:shadow-2xl"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
}
