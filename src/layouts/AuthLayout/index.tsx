import { memo, type ReactNode } from "react";
import { AuthLayoutWrap } from "./style";

interface AuthLayoutProps {
  children?: ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  return <AuthLayoutWrap>{children}</AuthLayoutWrap>;
};

export default memo(AuthLayout);
