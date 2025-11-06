import React from "react";
import { Typography } from "antd";
const About = () => {
  const { Title, Paragraph } = Typography;
  return (
    <main>
      <Title className="text-center my-3">About Page</Title>
      <hr />
      <Paragraph className="text-center fs-5">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum
        sapiente, neque maxime temporibus expedita autem architecto soluta
        tempore quod dignissimos.
      </Paragraph>
    </main>
  );
};

export default About;
