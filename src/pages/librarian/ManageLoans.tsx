import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Input, Tabs, message, Popconfirm, Avatar } from 'antd';
import { SearchOutlined, CheckCircleOutlined, ClockCircleOutlined, WarningOutlined, UserOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

// --- MOCK DATA ---
interface LoanData {
  key: string;
  loanId: string;
  readerName: string;
  bookTitle: string;
  borrowDate: string;
  dueDate: string;
  status: 'active' | 'overdue' | 'returned';
}

const initialData: LoanData[] = [
  { key: '1', loanId: 'PM001', readerName: 'Nguyễn Văn A', bookTitle: 'Clean Code', borrowDate: '01/11/2026', dueDate: '15/11/2026', status: 'active' },
  { key: '2', loanId: 'PM002', readerName: 'Trần Thị B', bookTitle: 'Sapiens', borrowDate: '20/10/2026', dueDate: '05/11/2026', status: 'overdue' },
  { key: '3', loanId: 'PM003', readerName: 'Lê Hoàng C', bookTitle: 'Dune', borrowDate: '05/11/2026', dueDate: '10/11/2026', status: 'returned' },
];

const ManageLoans: React.FC = () => {
  const [activeTab, setActiveTab] = useState('1');

  const handleReturn = (loanId: string) => {
    message.success(`Đã xác nhận trả sách cho phiếu ${loanId}`);
  };

  const columns: ColumnsType<LoanData> = [
    { title: 'Mã phiếu', dataIndex: 'loanId', key: 'loanId', width: '15%' },
    { 
      title: 'Độc giả', 
      key: 'reader', 
      width: '20%',
      render: (_, record) => (
        <Space>
          <Avatar size="small" icon={<UserOutlined />} />
          <span style={{ fontWeight: 500 }}>{record.readerName}</span>
        </Space>
      )
    },
    { title: 'Tựa sách', dataIndex: 'bookTitle', key: 'bookTitle', width: '30%' },
    { title: 'Ngày mượn', dataIndex: 'borrowDate', key: 'borrowDate', width: '15%' },
    { title: 'Hạn trả', dataIndex: 'dueDate', key: 'dueDate', width: '15%', render: (text) => <span style={{ color: '#d4380d', fontWeight: 500 }}>{text}</span> },
    {
      title: 'Trạng thái',
      key: 'status',
      dataIndex: 'status',
      width: '20%',
      render: (status) => {
        if (status === 'active') return <Tag color="processing" icon={<ClockCircleOutlined />}>Đang mượn</Tag>;
        if (status === 'overdue') return <Tag color="error" icon={<WarningOutlined />}>Quá hạn</Tag>;
        return <Tag color="success" icon={<CheckCircleOutlined />}>Đã trả</Tag>;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: '20%',
      render: (_, record) => (
        <Space size="middle">
          {record.status !== 'returned' && (
            <>
              <Popconfirm title="Xác nhận độc giả đã trả sách?" onConfirm={() => handleReturn(record.loanId)} okText="Xác nhận" cancelText="Hủy">
                <Button type="primary" size="small" style={{ backgroundColor: '#52c41a' }}>Nhận trả</Button>
              </Popconfirm>
              <Button size="small">Gia hạn</Button>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Quản lý Mượn / Trả sách</h2>
        <p style={{ color: '#888', marginTop: 5 }}>Theo dõi tình trạng mượn trả, xử lý gia hạn và cảnh báo quá hạn.</p>
      </div>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
          <Tabs defaultActiveKey="1" onChange={setActiveTab} style={{ marginBottom: -16 }}>
            <Tabs.TabPane tab="Tất cả phiếu" key="1" />
            <Tabs.TabPane tab="Đang mượn" key="2" />
            <Tabs.TabPane tab="Quá hạn" key="3" />
          </Tabs>
          <Input placeholder="Tìm mã phiếu, tên độc giả..." prefix={<SearchOutlined />} style={{ width: 300, borderRadius: 8, height: 35 }} />
        </div>
        <Table columns={columns} dataSource={initialData} pagination={{ pageSize: 5 }} />
      </Card>
    </div>
  );
};

export default ManageLoans;