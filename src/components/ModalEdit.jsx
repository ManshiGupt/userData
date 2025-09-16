import { Modal, Form, Input } from "antd";
import { useEffect } from "react";

function ModalEdit({ open, onCancel, onSave, user }) {
  const [form] = Form.useForm();

  
  useEffect(() => {
    if (user) {
      form.setFieldsValue(user);
    }
  }, [user, form]);

  return (
    <Modal
      title="Edit User"
      open={open}
      onOk={() => {
        form.validateFields().then((values) => {
          onSave(values);
        });
      }}
      onCancel={onCancel}
      okText="Save"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Name"
          rules={[{ required: true, message: "Please enter name" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: "Please enter email" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="phone" label="Phone">
          <Input />
        </Form.Item>
        <Form.Item name="website" label="Website">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default ModalEdit;
