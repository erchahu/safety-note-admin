import { memo, useCallback, useState } from "react";
import CountUp from "react-countup";
import type { DefaultTheme } from "styled-components";

import SvgIcon from "../SvgIcon";
import type { ImageType } from "../../../assets/images";
import { CardContent, CardWrap, SvgIconWrap, ValueWrap } from "./style";

interface Props {
  iconName: ImageType;
  color: keyof DefaultTheme["colors"];
  title: string;
  count: number;
}

interface State {
  isHovered: boolean;
}

const CountUpCard = ({ iconName, color, count, title }: Props) => {
  const [isHovered, setIsHovered] = useState<State["isHovered"]>(false);

  const onMouseEnter = useCallback(() => setIsHovered(true), []);
  const onMouseLeave = useCallback(() => setIsHovered(false), []);

  return (
    <CardWrap
      variant="borderless"
      countUpBg={color}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <CardContent>
        <SvgIconWrap className="svg-icon--wrap">
          <SvgIcon name={iconName} color={isHovered ? 'white' : color} />
        </SvgIconWrap>
        <ValueWrap
          title={title}
          value={count}
          formatter={(value) => <CountUp end={value as number} separator="," />}
        />
      </CardContent>
    </CardWrap>
  );
};

export default memo(CountUpCard);
