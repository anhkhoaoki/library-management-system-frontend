import React, { useState } from 'react';
import { Table, Tag, Space, Button, Input, Card, Typography, Modal, message } from 'antd';
import { 
  SearchOutlined, 
  UserAddOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  LockOutlined 
} from '@ant-design/icons';

const { Title } = Typography;

// Mock data người dùng hệ thống thư viện
const initialData = [
  {
    key: '1',
    name: 'Nguyễn Đình Thủ Thư',
    email: 'librarian@thuvien.edu.vn',
    role: 'librarian',
    status: 'active',
    joinDate: '2024-01-15',
  },
  {
    key: '2',
    name: 'Trần Độc Giả',
    email: 'reader01@gmail.com',
    role: 'reader',
    status: 'active',
    joinDate: '2024-02-20',
  },
  {
    key: '3',
    name: 'Lê Quản Trị',
    email: 'admin@thuvien.edu.vn',
    role: 'admin',
    status: 'active',
    joinDate: '2023-12-01',
  },
  {
    key: '4',
    name: 'Phạm Thị Khóa',
    email: 'locked_user@gmail.com',
    role: 'reader',
    status: 'locked',
    joinDate: '2024-03-10',
  },
];

export default function ManageAccount({ messageApi }: { messageApi: any }) {
  const [data, setData] = useState(initialData);

  const handleDelete = (name: string) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: `Bạn có chắc chắn muốn xóa tài khoản của ${name}?`,
      okText: 'Xóa',
      okType: 'danger',
      cancelText: 'Hủy',
      onOk() {
        message.success(`Đã xóa tài khoản ${name}`);
      },
    });
  };

  const columns = [
    {
      title: 'Họ và tên',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <span style={{ fontWeight: 600 }}>{text}</span>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Vai trò',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        let color = role === 'admin' ? 'volcano' : role === 'librarian' ? 'blue' : 'green';
        return <Tag color={color}>{role.toUpperCase()}</Tag>;
      },
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'error'}>
          {status === 'active' ? 'Đang hoạt động' : 'Đã khóa'}
        </Tag>
      ),
    },
    {
      title: 'Ngày tham gia',
      dataIndex: 'joinDate',
      key: 'joinDate',
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="text" icon={<EditOutlined />} />
          <Button type="text" icon={<LockOutlined />} />
          <Button type="text" danger icon={<DeleteOutlined />} onClick={() => handleDelete(record.name)} />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Quản lý tài khoản người dùng</Title>
        <Button type="primary" icon={<UserAddOutlined />}>Thêm người dùng mới</Button>
      </div>

      <Card style={{ borderRadius: 12 }}>
        <div style={{ marginBottom: 16 }}>
          <Input
            placeholder="Tìm kiếm theo tên hoặc email..."
            prefix={<SearchOutlined />}
            style={{ width: 350 }}
          />
        </div>
        
        <Table 
          columns={columns} 
          dataSource={data} 
          bordered 
          pagination={{ pageSize: 5 }}
        />
      </Card>
    </div>
  );
}