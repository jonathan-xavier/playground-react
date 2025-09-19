import "./index.css";
import { Button, Form, Input, Layout, type FormProps } from "antd";

const layoutStyle: React.CSSProperties = {
  height: "500px",
  width: "500px",
  marginTop: "2rem",
};

type InputType = {
  item?: string;
};
const App: React.FC = () => {
  const [form] = Form.useForm();

  const onFinish: FormProps<InputType>["onFinish"] = (values) => {
    console.log("Success:", values);
  };

  return (
    <Layout style={layoutStyle}>
      <div>
        <Form
          name="input"
          style={{ maxWidth: 400 }}
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          form={form}
        >
          <Form.Item<InputType>
            label="item"
            name="item"
            rules={[
              {
                required: true,
                message: "Insira um item",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Button type="primary" onClick={form.submit}>
            Confirmar
          </Button>
        </Form>
      </div>
    </Layout>
  );
};

export default App;
