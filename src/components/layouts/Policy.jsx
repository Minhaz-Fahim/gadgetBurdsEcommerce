import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import { PiNumberTwoBold } from "react-icons/pi";
import Heading from "../Heading";
import { FaTruck, FaUndo } from "react-icons/fa";

const Policy = () => {
  return (
    <>
      <div className="py-5">
        <Container>
          <Flex className = {'justify-between'}>
            <div className="flex gap-x-2 items-center">
              <PiNumberTwoBold />
              <Heading text={"Two years warranty"} as={"h3"} />
            </div>

            <div className="flex gap-x-2 items-center">
              <FaTruck />
              <Heading text={"Free shipping"} as={"h3"} />
            </div>

            <div className="flex gap-x-2 items-center">
              <FaUndo />
              <Heading text={"Return policy in 30 days"} as={"h3"} />
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Policy;
