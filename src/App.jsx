import React, { useState } from "react";
import { DeleteIcon, ExternalLink, Plus } from "lucide-react";
import { Modal, Form, Input, Divider, Button } from "antd";
import { useBookMark } from "./Zustand/useBookMark";
import { nanoid } from "nanoid";
import moment from "moment";

function App() {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const { bookMark, addBookmark } = useBookMark();
  const createBookMark = (values) => {
    values.date = new Date();
    values.id = nanoid();
    addBookmark(values);
    handelColse();
  };
  const handelColse = () => {
    setOpen(false);
    form.resetFields();
  };
  return (
    <div className="bg-gray-300 min-h-screen py-12">
      <div className="w-10/12 mx-auto grid grid-cols-4 gap-8">
        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center justify-center hover:scale-105 duration-300">
          <div className="mb-4 bg-orange-600 text-white rounded-full w-14 h-14 flex items-center justify-center active:scale-95 duration-300">
            <Plus onClick={() => setOpen(true)} className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-semibold">Add Bookmark</h1>
        </div>
        {bookMark.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center justify-center"
          >
            <h1 className="text-2xl font-semibold">{item.bookMark}</h1>
            <label className="text-gray-500 mt-1 text-xs">
              {moment(item.date).format("DD,MMM,YYYY hh:mm A")}
            </label>
            <a
              href={item.link}
              target="_blank"
              className="flex gap-2 mt-4 text-green-600 font-medium hover:underline hover:cursor-pointer"
            >
              <ExternalLink />
              Browser Links
            </a>
          </div>
        ))}
      </div>
      <Modal
        open={open}
        footer={null}
        title=" Cerate a new book record"
        onCancel={handelColse}
      >
        <Divider />
        <Form layout="vertical" onFinish={createBookMark} form={form}>
          <Form.Item
            label="New BookMark"
            name="bookMark"
            rules={[{ required: true }]}
          >
            <Input placeholder="Enter New Bookmark" size="large" />
          </Form.Item>
          <Form.Item
            label="Link"
            name="link"
            rules={[{ required: true, type: "url" }]}
          >
            <Input placeholder="Enter New Bookmark" size="large" />
          </Form.Item>
          <Form.Item>
            <Button htmlType="submit" size="large" type="primary">
              Create
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default App;
