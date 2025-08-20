import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import { Link } from "react-router-dom";
import Heading from "../Heading";
import logo from "/src/assets/logo.png";
import Image from "../Image";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io5";

const Footer = () => {
  return (
    <>
      <div className="bg-footerBgColor py-[55px]">
        <Container>
          <Flex className={"justify-between"}>
            <div className="">
              <Heading
                text={"MENU"}
                as={"h3"}
                className={"font-bold text-16"}
              />
              <ul className="gap-x-6 text-menuColor text-14">
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Home
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Shop
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    About
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Contacts
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Journal
                  </li>
                </Link>
              </ul>
            </div>

            <div className="">
              <Heading
                text={"SHOP"}
                as={"h3"}
                className={"font-bold text-16"}
              />
              <ul className="gap-x-6 text-menuColor text-14">
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Category 1
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Category 2
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Category 3
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Category 4
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Category 5
                  </li>
                </Link>
              </ul>
            </div>

            <div className="">
              <Heading
                text={"HELP"}
                as={"h3"}
                className={"font-bold text-16"}
              />
              <ul className="gap-x-6 text-menuColor text-14">
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Privacy Policy
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Terms & Conditions
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Special E-shop
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Shipping
                  </li>
                </Link>
                <Link>
                  <li className="hover:text-menuHoverColor hover:font-bold duration-700">
                    Secure Payments
                  </li>
                </Link>
              </ul>
            </div>

            <div className="">
                <Heading className = {'text-[16px] font-bold text-menuHoverColor'} text = {'(052) 611-5711'} as = {'h3'}/>
                <Heading className = {'text-[16px] font-bold text-menuHoverColor'} text = {'company@domain.com'} as = {'h4'}/>
                <Heading className = {' text-[14px] text-[#6D6D6D]'} text = {'575 Crescent Ave. Quakertown, PA 18951'} as ={'p'}/>
            </div>

            <div className="">
                <Image imgSrc = {logo}/>
            </div>
          </Flex>
          <div className="flex justify-between py-[60px]">
            <div className="flex gap-x-6">
                <FaFacebookF />
                <FaLinkedinIn />
                <IoLogoInstagram />
            </div>
            <div className="">
                <Heading className = {'text-14 text-[#6D6D6D]'} text = {'2020 Orebi Minimal eCommerce Figma Template by Adveits'} as = {'p'}/>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default Footer;
