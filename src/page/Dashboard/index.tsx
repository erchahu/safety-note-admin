import { Flex } from "antd";
import { memo } from "react";
import { CountMaps, LineCharts } from "./components";

const Dashboard = () => {

  return (
    <Flex style={{ marginLeft: 10, marginRight: 10 }} vertical gap={10}>
      <CountMaps />
      <LineCharts />
    </Flex>
  );
};

export default memo(Dashboard);
