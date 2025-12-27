import React, { memo, useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  UserOutlined,
  DashboardOutlined,
  TeamOutlined,
  LoginOutlined,
} from "@ant-design/icons";
import { Menu, Avatar, Typography, message } from "antd";
import type { MenuProps } from "antd";
import { LayoutContentBox, MenuLayoutBox, MenuLayoutContainer, MenuLogo, SiderBar, SiderBarBottom, SiderBarBottomItem, SiderBarTop } from "./style";
import logoIcon from "../../assets/logo.png";

const { Text } = Typography;

const MenuLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState<string[]>(["dashboard"]);
  const [openKeys, setOpenKeys] = useState<string[]>(["dashboard"]);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // localStorage.removeItem("token");
    navigate("/login", { replace: true });
    message.success("已退出登录");
  };

  const handleMenuClick: MenuProps["onClick"] = (e) => {
    setSelectedKeys([e.key]);
  };

  // 监听路由变化，更新菜单选中状态
  useEffect(() => {
    const path = location.pathname;
    if (path.includes("/dashboard")) {
      setSelectedKeys(["dashboard"]);
      setOpenKeys(["dashboard"]);
    } else if (path.includes("/internal")) {
      setSelectedKeys([path.split("/").pop() || "internal-list"]);
      setOpenKeys(["internal"]);
    } else if (path.includes("/user")) {
      setSelectedKeys([path.split("/").pop() || "user-list"]);
      setOpenKeys(["user"]);
    } else if (path.includes("/settings")) {
      setSelectedKeys([path.split("/").pop() || "system-config"]);
      setOpenKeys(["settings"]);
    }
  }, [location.pathname]);

  const menuItems: MenuProps["items"] = [
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
      onClick: () => navigate("/dashboard"),
    },
    {
      key: "internal",
      icon: <TeamOutlined />,
      label: "内部人员管理",
      children: [
        {
          key: "internal-list",
          label: "人员列表",
          onClick: () => navigate("/home/internal/list"),
        },
        {
          key: "internal-roles",
          label: "角色管理",
          onClick: () => navigate("/internal/roles"),
        },
        {
          key: "internal-permissions",
          label: "权限配置",
          onClick: () => navigate("/internal/permissions"),
        },
      ],
    },
    {
      key: "user",
      icon: <UserOutlined />,
      label: "用户管理",
      children: [
        {
          key: "user-list",
          label: "用户列表",
          onClick: () => navigate("/user/list"),
        },
        {
          key: "user-groups",
          label: "用户分组",
          onClick: () => navigate("/user/groups"),
        },
      ],
    },
  ];

  return (
    <MenuLayoutContainer>
      <MenuLayoutBox>
        <SiderBar
          trigger={null}
          collapsible
          collapsed={collapsed}
        >
          <SiderBarTop>
            <MenuLogo>
              <img
                src={logoIcon}
                alt="logo"
                width={60}
                height={60}
              />
              {!collapsed && (
                <Text strong className="logo-text">
                  每日平安签
                </Text>
              )}
            </MenuLogo>

            <Menu
              mode="inline"
              selectedKeys={selectedKeys}
              openKeys={openKeys}
              onOpenChange={(keys) => setOpenKeys(keys as string[])}
              items={menuItems}
              onClick={handleMenuClick}
            />
          </SiderBarTop>
          <SiderBarBottom>
            <SiderBarBottomItem>
              <Avatar
                icon={<UserOutlined />}
                src="https://randomuser.me/api/portraits/men/32.jpg"
              />
              <Text type="secondary" style={{ fontSize: 12 }}>
                胡丽霞
              </Text>
            </SiderBarBottomItem>
            <SiderBarBottomItem>
              <LoginOutlined style={{ color: '#f00' }} />
              <Text type="secondary" style={{ fontSize: 12 }}>
                退出登录
              </Text>
            </SiderBarBottomItem>
          </SiderBarBottom>
        </SiderBar>
        <LayoutContentBox>
          <Outlet />
        </LayoutContentBox>
      </MenuLayoutBox>
    </MenuLayoutContainer>
  );
};

export default memo(MenuLayout);
