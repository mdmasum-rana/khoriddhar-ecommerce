import React from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import CartIcon from "./Cart";
import user_avatar from "../assets/user_avatar.png";


export default function Header() {
  return (
    <header className="bg-slate-200 shadow-md">
      <div className="flex justify-between p-3 max-w-7xl mx-auto items-center">
        <Link to="/">
          <h1 className="font-bold text-sm sm:text-xl">
            <span className=" text-slate-700">Korid</span>
            <span className="text-slate-500">dhar</span>
          </h1>
        </Link>

        <form
          className="flex bg-slate-300 rounded-lg p-2 items-center"
          action="search"
        >
          <input
            required
            type="text"
            placeholder="Searching..."
            className="bg-transparent -2 mx-2 focus:outline-none w-28 sm:w-64 p3"
          />
          <button className="bg-green-700 rounded-lg p-3">
            <FaSearch className="text-slate-100 " />
          </button>
        </form>

        <div className="flex items-center">
          <div className="flex gap-2 items-center">
            <Link to={"/login"}>
              <button className="font-semibold p-3 text-sm sm:text-xl text-red-500 hover:bg-slate-300 hover:rounded-lg">
                Login
              </button>
            </Link>
            <span className="hidden sm:inline">|</span>
            <Link to={"/sign-up"}>
              <button className="hidden sm:inline font-semibold p-3 text-sm sm:text-xl text-red-500 hover:bg-slate-300 rounded-lg">
                Sign Up
              </button>
            </Link>
          </div>

          <div className="flex gap-2 items-center">
            <Link to={"/profile"}>
              <img
                className="w-10 h-10 rounded-full"
                src={user_avatar}
                alt="profile avatar"
              />
            </Link>
            <Link to={"/cart"}>
              <CartIcon itemCount={4}/>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
