import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Input, Modal, Form } from 'antd';
import { SearchOutlined, UserAddOutlined, EditOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

// --- MOCK DATA ---
interface ReaderData {
  key: string;
  readerId: string;
  name: string;
  email: string;
  phone: string;
  activeLoans: number;
  status: 'active' | 'locked';
}

const initialData: ReaderData[] = [
  { key: '1', readerId: 'RD001', name: 'Nguyễn Văn A', email: 'nva@email.com', phone: '0901234567', activeLoans: 2, status: 'active' },
  { key: '2', readerId: 'RD002', name: 'Trần Thị B', email: 'ttb@email.com', phone: '0987654321', activeLoans: 1, status: 'locked' },
];

const ManageReaders: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<ReaderData> = [
    { title: 'Mã thẻ', dataIndex: 'readerId', key: 'readerId', width: '15%' },
    { title: 'Họ và tên', dataIndex: 'name', key: 'name', width: '25%', render: (text) => <span style={{ fontWeight: 500 }}>{text}</span> },
    { title: 'Thông tin liên hệ', key: 'contact', width: '30%', render: (_, record) => (
        <div style={{ fontSize: 13, color: '#555' }}>
          <div><MailOutlined /> {record.email}</div>
          <div>{record.phone}</div>
        </div>
      )
    },
    { title: 'Đang mượn (cuốn)', dataIndex: 'activeLoans', key: 'activeLoans', width: '20%', align: 'center' },
    {
      title: 'Trạng thái thẻ',
      key: 'status',
      dataIndex: 'status',
      width: '20%',
      render: (status) => (
        status === 'active' ? <Tag color="success">Hoạt động</Tag> : <Tag color="error">Bị khóa</Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: '20%',
      render: () => (
        <Space size="middle">
          <Button type="text" shape="circle" icon={<EditOutlined style={{ color: '#faad14' }} />} />
          <Button type="text" shape="circle" danger icon={<LockOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Quản lý Độc giả</h2>
          <p style={{ color: '#888', marginTop: 5 }}>Quản lý thông tin tài khoản bạn đọc và tình trạng thẻ thư viện.</p>
        </div>
        <Button type="primary" icon={<UserAddOutlined />} onClick={() => setIsModalOpen(true)} style={{ borderRadius: 8, height: 40 }}>
          Cấp thẻ Độc giả mới
        </Button>
      </div>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <div style={{ marginBottom: 16 }}>
          <Input placeholder="Tìm kiếm theo mã thẻ, tên, số điện thoại..." prefix={<SearchOutlined />} style={{ width: 350, borderRadius: 8 }} />
        </div>
        <Table columns={columns} dataSource={initialData} pagination={{ pageSize: 5 }} />
      </Card>

      <Modal title="Cấp thẻ Độc giả mới" open={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()} okText="Lưu thông tin" cancelText="Hủy">
        <Form form={form} layout="vertical" style={{ marginTop: 20 }}>
          <Form.Item name="name" label="Họ và tên" rules={[{ required: true }]}>
            <Input placeholder="Nhập tên độc giả" />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input placeholder="Nhập email" />
          </Form.Item>
          <Form.Item name="phone" label="Số điện thoại">
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageReaders;