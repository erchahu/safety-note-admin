import { Flex } from "antd";
import { memo } from "react";
import { CountMaps } from "./components";

const Dashboard = () => {

  return (
    <Flex vertical gap={10}>
      <CountMaps />
    </Flex>
  );
};

export default memo(Dashboard);
