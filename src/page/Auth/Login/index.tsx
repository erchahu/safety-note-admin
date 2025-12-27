import { memo, useCallback } from "react";
import AuthLayout from "../../../layouts/AuthLayout";
import { Button, Form, Input } from "antd";
import { AuthLayoutWrap, LoginForm, LoginFormTitle, LoginFormTitleWrap } from "./style";
import { LockOutlined, UserOutlined } from "@ant-design/icons";

import logoIcon from "../../../assets/logo.png";

interface FieldType {
  accountID: string;
  password: string;
}

const Login = () => {
  const onFinish = useCallback(() => {}, []);

  const onFinishFailed = useCallback(() => {}, []);

  return (
    <AuthLayoutWrap>
      <AuthLayout>
        <LoginForm
          name="basic"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <LoginFormTitleWrap>
            <img src={logoIcon} width={100} />
            <LoginFormTitle>每日平安签</LoginFormTitle>
          </LoginFormTitleWrap>
          <Form.Item<FieldType>
            name="accountID"
            rules={[{ required: true, message: "Please input your 账户ID!" }]}
          >
            <Input prefix={<UserOutlined />} />
          </Form.Item>

          <Form.Item<FieldType>
            name="password"
            rules={[{ required: true, message: "Please input your 密码!" }]}
          >
            <Input.Password prefix={<LockOutlined />} />
          </Form.Item>

          <Form.Item label={null}>
            <Button block type="primary" htmlType="submit">
              登 陆
            </Button>
          </Form.Item>
        </LoginForm>
      </AuthLayout>
    </AuthLayoutWrap>
  );
};

export default memo(Login);
