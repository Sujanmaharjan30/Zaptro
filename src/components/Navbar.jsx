import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LuMapPin } from "react-icons/lu";
import { FaCaretDown } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";
import { CgClose } from "react-icons/cg";
import ResponsiveMenu from "./ResponsiveMenu";
import { useCart } from "../context/CartContext";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
  const { cartItem } = useCart();
  const [openNav, setOpenNav] = useState(false);

  const toggleDropDown = () => {
    setOpenDropdown(!openDropdown);
  };

  const links = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "Products", path: "/products" },
    { id: 3, name: "About", path: "/about" },
    { id: 4, name: "Contact", path: "/contact" },
  ];

  return (
    <div className="bg-white py-3 shadow-2xl px-4 md:px-0">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex gap-7 items-center">
          <Link to="/">
            <h1 className="font-bold text-3xl">
              <span className="text-red-500 font-serif">Z</span>aptro
            </h1>
          </Link>

          {/* Location dropdown for desktop */}
          <div className="hidden md:flex gap-1 cursor-pointer text-gray-700 items-center">
            <LuMapPin className="text-red-500" />
            <span className="font-semibold">
              {location ? (
                <div className="-space-y-2">
                  <p>{location.country}</p>
                  <p>{location.state}</p>
                </div>
              ) : (
                "Add Address"
              )}
            </span>
            <FaCaretDown onClick={toggleDropDown} />
          </div>

          {/* Location dropdown panel */}
          {openDropdown && (
            <div className="w-[250px] h-max shadow-2xl z-50 fixed bg-white top-16 left-60 border-2 p-5 border-gray-100 rounded-md">
              <h1 className="font-semibold text-xl mb-4 flex justify-between">
                Change Location
                <span onClick={toggleDropDown}>
                  <CgClose />
                </span>
              </h1>
              <button
                onClick={getLocation}
                className="bg-red-500 px-3 py-1 text-white rounded-md cursor-pointer"
              >
                Detect my location
              </button>
            </div>
          )}
        </div>

        {/* Desktop navigation menu */}
        <div className="hidden md:flex gap-7 items-center ml-auto text-[16px] font-semibold">
          <ul className="flex gap-7">
            {links.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 cursor-pointer ${
                      isActive
                        ? "text-red-500 border-b-2 border-red-500"
                        : "text-gray-800"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Cart icon */}
          <Link to="/cart" className="relative">
            <IoCartOutline className="h-7 w-7" />
            <span className="px-2 bg-red-500 rounded-full absolute -top-3 -right-3 text-white">
              {cartItem.length}
            </span>
          </Link>

          {/* Clerk auth buttons */}
          <div>
            <SignedOut>
              <SignInButton className="bg-red-500 px-3 py-1 cursor-pointer rounded-md text-white" />
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <div className="md:hidden flex items-center gap-4">
          <Link to="/cart" className="relative">
            <IoCartOutline className="h-7 w-7" />
            <span className="px-2 bg-red-500 rounded-full absolute -top-3 -right-3 text-white">
              {cartItem.length}
            </span>
          </Link>

          {openNav ? (
            <HiMenuAlt3
              onClick={() => setOpenNav(false)}
              className="h-7 w-7 cursor-pointer"
            />
          ) : (
            <HiMenuAlt1
              onClick={() => setOpenNav(true)}
              className="h-7 w-7 cursor-pointer"
            />
          )}
        </div>
      </div>

      {/* Mobile responsive menu */}
      <ResponsiveMenu openNav={openNav} setOpenNav={setOpenNav} />
    </div>
  );
};

export default Navbar;
