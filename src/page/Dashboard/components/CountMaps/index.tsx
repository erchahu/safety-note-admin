import { Flex } from "antd";
import { memo } from "react";
import type { DefaultTheme } from "styled-components";
import { CountUpCard } from "../../../../components/ui";
import type { ImageType } from "../../../../assets/images";

interface CountMapItem {
  name: ImageType;
  color: keyof DefaultTheme["colors"];
  title: string;
  count: number;
}

type CountMapItems = CountMapItem[];

const CountMaps = () => {
  const countMap: CountMapItems = [
    {
      name: "users",
      color: "dashBoardColor1",
      title: "激活用户",
      count: 10000,
    },
    {
      name: "userChecked",
      color: "dashBoardColor2",
      title: "今日已打卡",
      count: 9900,
    },
    {
      name: 'userNoCheck',
      color: "dashBoardColor3",
      title: "未打卡用户",
      count: 200,
    },
    { name: 'userTodo', color: "dashBoardColor4", title: "待办事项", count: 3234 },
  ];

  return (
    <Flex gap={10}>
      {countMap.map((item) => (
        <CountUpCard
          iconName={item.name}
          color={item.color}
          title={item.title}
          count={item.count}
        />
      ))}
    </Flex>
  );
};

export default memo(CountMaps);
