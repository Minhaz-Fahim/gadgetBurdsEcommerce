import React from "react";
import Heading from "../Heading";
import Container from "../Container";
import Flex from "../Flex";
import Product from "../Product";
import newArrivalOne from "/src/assets/newArrivalOne.png";
import newArrivalTwo from "/src/assets/newArrivalTwo.png";
import newArrivalThree from "/src/assets/newArrivalThree.png";
import newArrivalFour from "/src/assets/newArrivalFour.png";

const NewArrival = () => {
  return (
    <>
      <div className="py-6">
        <Container>
          <Heading
            className={"text-[39px] font-bold text-menuHoverColor"}
            text={"New Arrivals"}
            as={"h3"}
          />
          <Flex className={"mt-6 gap-x-5"}>
            <Product productImg={newArrivalOne} bdgText={"10%"} />
            <Product productImg={newArrivalTwo} bdgText={"New"} />
            <Product productImg={newArrivalThree} bdgText={"New"} />
            <Product productImg={newArrivalFour} bdgText={"New"} />
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default NewArrival;
