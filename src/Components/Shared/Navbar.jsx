import React from 'react';
import img from '../../assets/logo.png'
import { NavLink } from 'react-router';
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
    return (
      <div className="bg-white  shadow ">
        <nav className=" flex flex-wrap justify-between items-center container mx-auto   py-2 ">
          <img src={img} alt="" className="w-12" />
          <ul className="flex flex-wrap gap-5">
            <li>
              <NavLink to={"/"} className={({isActive})=>`font-bold p-2 ${isActive ? "bg-purple-100  rounded border border-purple-500 " :""}`}>Home</NavLink>
            </li>
            <li>
              <NavLink to={"/apps"} className={({isActive})=>`font-bold p-2 ${isActive ? "bg-purple-100  rounded border border-purple-500 " :""}`}>Apps</NavLink>
            </li>
            <li>
              <NavLink to={"/installApps"} className={({isActive})=>`font-bold p-2 ${isActive ? "bg-purple-100  rounded border border-purple-500 " :""}`}>Instation</NavLink>
            </li>
            <li>
              <NavLink to={"/dasbord"} className={({isActive})=>`font-bold p-2 ${isActive ? "bg-purple-100  rounded border border-purple-500 " :""}`}>Dashboard</NavLink>
            </li>
          </ul>
          <button className="btn max-sm:hidden bg-purple-400 rounded-2xl cursor-pointer hover:transform-stroke font-bold">
            {" "}
            <FaGithub className="size-4"></FaGithub> Contribute
          </button>
        </nav>
      </div>
    );
};

export default Navbar;