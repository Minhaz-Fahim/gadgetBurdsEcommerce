import React from "react";
import Image from "./Image";
import Badge from "./Badge";
import Flex from "./Flex";
import Heading from "./Heading";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { HiRefresh } from "react-icons/hi";

const Product = ({ productImg, bdgText }) => {
  return (
    <>
    <div className="w-1/4 relative group">
        <Image imgSrc={productImg} className={"w-full"} />
        <Badge className={"absolute top-5 left-5"} badgeText={bdgText} />

        <div className="bg-white p-3 opacity-0 group-hover:opacity-100 absolute left-0 bottom-6 w-full group-hover:duration-700">
          <div className="flex items-center justify-end gap-x-3">
            <Heading
              className={"text-16 text-menuColor"}
              text={"Add to Wish List"}
              as={"h3"}
            />
            <FaHeart />
          </div>

          <div className="flex items-center justify-end gap-x-3">
            <Heading
              className={"text-16 text-menuColor"}
              text={"Compare"}
              as={"h3"}
            />
            <HiRefresh />
          </div>

          <div className="flex items-center justify-end gap-x-3">
            <Heading
              className={"text-16 font-bold text-menuHoverColor"}
              text={"Add to Cart"}
              as={"h3"}
            />
            <FaShoppingCart />
          </div>
        </div>

        <Flex className={"justify-between"}>
          <Heading text={"Basic Crew Neck Tee"} as={"h3"} />
          <Heading text={"$44.00"} as={"h4"} />
        </Flex>
    </div>
    </>
  );
};

export default Product;
