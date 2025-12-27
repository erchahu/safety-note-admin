import { lazy, memo } from "react";
import Icon from "@ant-design/icons";
import type { ImageType } from "../../../assets/images";
import { useTheme, type DefaultTheme } from "styled-components";

interface IconProps {
  name: ImageType;
  size?: number | string;
  color?: keyof DefaultTheme['colors'];
}

const iconCache = new Map();

const SvgIcon = ({
  name,
  size = 40,
  color,
}: IconProps) => {
  const theme = useTheme();
  if (!iconCache.has(name)) {
    iconCache.set(
      name,
      lazy(() => import(`../../../assets/images/files/${name}.svg?react`))
    );
  }

  const LazyIcon = iconCache.get(name);

  return (
    <Icon component={LazyIcon} style={{ color: color && theme.colors[color], fontSize: size }} />
  );
};

export default memo(SvgIcon);
