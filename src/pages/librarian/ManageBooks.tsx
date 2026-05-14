import React, { useState } from 'react';
import { 
  Card, Table, Button, Space, Tag, Input, Modal, Form, Select, Tooltip, Popconfirm 
} from 'antd';
import { 
  PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, RobotOutlined, BookOutlined 
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

// --- MOCK DATA: Dữ liệu mẫu ---
interface BookData {
  key: string;
  bookId: string;
  title: string;
  author: string;
  category: string[];
  quantity: number;
  available: number;
  status: 'available' | 'low' | 'out';
}

const initialData: BookData[] = [
  {
    key: '1',
    bookId: 'B001',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    category: ['CNTT', 'Lập trình'],
    quantity: 10,
    available: 8,
    status: 'available',
  },
  {
    key: '2',
    bookId: 'B002',
    title: 'Sapiens: Lược sử loài người',
    author: 'Yuval Noah Harari',
    category: ['Lịch sử', 'Khoa học'],
    quantity: 5,
    available: 1,
    status: 'low',
  },
  {
    key: '3',
    bookId: 'B003',
    title: 'Dune - Xứ cát',
    author: 'Frank Herbert',
    category: ['Khoa học viễn tưởng'],
    quantity: 3,
    available: 0,
    status: 'out',
  },
];

const ManageBooks: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  // --- CỘT CỦA BẢNG ---
  const columns: ColumnsType<BookData> = [
    {
      title: 'Mã sách',
      dataIndex: 'bookId',
      key: 'bookId',
      width: '15%',
    },
    {
      title: 'Tựa sách',
      dataIndex: 'title',
      key: 'title',
      width: '30%',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
      title: 'Tác giả',
      dataIndex: 'author',
      key: 'author',
    },
    {
      title: 'Thể loại',
      key: 'category',
      dataIndex: 'category',
      render: (_, { category }) => (
        <>
          {category.map((tag) => {
            let color = tag.length > 5 ? 'geekblue' : 'green';
            if (tag === 'CNTT') color = 'volcano';
            return (
              <Tag color={color} key={tag}>
                {tag.toUpperCase()}
              </Tag>
            );
          })}
        </>
      ),
    },
    {
      title: 'Kho/Sẵn sàng',
      key: 'inventory',
      render: (_, record) => (
        <span>
          {record.available} / {record.quantity}
        </span>
      ),
    },
    {
      title: 'Tình trạng',
      key: 'status',
      dataIndex: 'status',
      render: (status) => {
        let color = 'success';
        let text = 'Còn sách';
        if (status === 'low') { color = 'warning'; text = 'Sắp hết'; }
        if (status === 'out') { color = 'error'; text = 'Hết sách'; }
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="AI Tóm tắt & Phân tích">
            <Button type="text" shape="circle" icon={<RobotOutlined style={{ color: '#1890ff' }} />} />
          </Tooltip>
          <Tooltip title="Chỉnh sửa">
            <Button type="text" shape="circle" icon={<EditOutlined style={{ color: '#faad14' }} />} />
          </Tooltip>
          <Popconfirm title="Bạn có chắc chắn muốn xóa sách này?" okText="Xóa" cancelText="Hủy">
            <Button type="text" shape="circle" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // --- XỬ LÝ MODAL THÊM SÁCH ---
  const handleAddSubmit = (values: any) => {
    console.log('Thêm sách mới:', values);
    setIsModalOpen(false);
    form.resetFields();
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Quản lý danh mục sách</h2>
          <p style={{ color: '#888', marginTop: 5 }}>Quản lý kho sách, thêm mới và phân loại tự động bằng AI.</p>
        </div>
        <Space>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={() => setIsModalOpen(true)}
            style={{ borderRadius: 8, height: 40 }}
          >
            Thêm sách mới
          </Button>
          <Button 
            icon={<RobotOutlined />} 
            style={{ borderRadius: 8, height: 40, borderColor: '#1890ff', color: '#1890ff' }}
          >
            Nhập nhanh bằng AI
          </Button>
        </Space>
      </div>

      <Card bordered={false} style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <div style={{ marginBottom: 16, display: 'flex', gap: 16 }}>
          <Input 
            placeholder="Tìm kiếm theo mã sách, tựa sách, tác giả..." 
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }}/>} 
            style={{ width: 350, borderRadius: 8 }} 
          />
          <Select defaultValue="all" style={{ width: 150 }} options={[
            { value: 'all', label: 'Tất cả thể loại' },
            { value: 'cntt', label: 'CNTT' },
            { value: 'history', label: 'Lịch sử' },
          ]} />
        </div>

        <Table 
          columns={columns} 
          dataSource={initialData} 
          pagination={{ pageSize: 5 }} 
        />
      </Card>

      {/* --- MODAL THÊM SÁCH --- */}
      <Modal 
        title={<><BookOutlined style={{ marginRight: 8, color: '#1890ff' }}/> Thêm sách mới</>}
        open={isModalOpen} 
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        okText="Lưu thông tin"
        cancelText="Hủy bỏ"
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleAddSubmit} style={{ marginTop: 20 }}>
          <Form.Item name="title" label="Tựa sách" rules={[{ required: true, message: 'Vui lòng nhập tựa sách!' }]}>
            <Input placeholder="Ví dụ: Đắc Nhân Tâm" />
          </Form.Item>
          <Form.Item name="author" label="Tác giả" rules={[{ required: true, message: 'Vui lòng nhập tác giả!' }]}>
            <Input placeholder="Ví dụ: Dale Carnegie" />
          </Form.Item>
          <Space style={{ width: '100%' }}>
             <Form.Item name="category" label="Thể loại" style={{ width: 280 }}>
              <Select mode="tags" placeholder="Chọn hoặc nhập thể loại" />
            </Form.Item>
            <Form.Item name="quantity" label="Số lượng nhập" style={{ width: 250 }}>
              <Input type="number" min={1} placeholder="Số lượng" />
            </Form.Item>
          </Space>
          <Form.Item name="description" label="Tóm tắt nội dung (Có thể dùng AI tạo tự động)">
            <Input.TextArea rows={4} placeholder="Nhập tóm tắt hoặc bấm nút AI bên dưới..." />
          </Form.Item>
          <Button type="dashed" icon={<RobotOutlined />} block>Tạo tóm tắt bằng AI</Button>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageBooks;