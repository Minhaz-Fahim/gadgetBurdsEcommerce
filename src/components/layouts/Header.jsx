import React from "react";
import { Link } from "react-router-dom";
import Container from "../Container";
import Flex from "../Flex";
import Image from "../Image";
import logo from "/src/assets/logo.png";
import { FaBarsStaggered } from "react-icons/fa6";
import Heading from "../Heading";
import { FaSearch, FaUser, FaCaretDown, FaShoppingCart } from "react-icons/fa";

const Header = () => {
  return (
    <>
      <div className="py-[30px]">
        <Container>
          <Flex className={"justify-between"}>
            <div className="w-[40%]">
             <Link to={"/"}> <Image imgSrc={logo} /> </Link>
            </div>
            <div className="w-[60%]">
              <ul className="flex gap-x-6 text-menuColor text-14">
                <Link to={"/"}>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Home
                  </li>
                </Link>
                <Link to={"/"}>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Shop
                  </li>
                </Link>
                <Link to={"/about"}>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    About
                  </li>
                </Link>
                <Link to={"/"}>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Contacts
                  </li>
                </Link>
                <Link to={"/"}>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Journal
                  </li>
                </Link>
              </ul>
            </div>
          </Flex>
        </Container>
      </div>
      <div className="bg-secoundMenuBgColor py-[25px]">
        <Container>
          <Flex className={"justify-between"}>
            <div className="flex items-center gap-x-2">
              <FaBarsStaggered />
              <Heading text={"Shop by Category"} as={"h3"} />
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search Products"
                className="py-4 px-5 w-[600px] bg-white outline-0 text-14 placeholder: text-[#C4C4C4]"
              />
              <FaSearch className="absolute right-5 top-1/2 -translate-y-1/2 "/>
            </div>
            <div className="flex gap-x-6">
                <div className="flex">
                  <FaUser />
                  <FaCaretDown />
                </div>
                <FaShoppingCart />
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Header;
