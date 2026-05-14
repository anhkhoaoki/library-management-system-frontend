import React, { useState } from 'react';

import { Card, Table, Button, Space, Tag, Input, Select, Modal, Form, Progress, message, Statistic, Row, Col } from 'antd';
import { SearchOutlined, CheckCircleOutlined, ExclamationCircleOutlined, BarcodeOutlined, PrinterOutlined, AlertOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface InventoryItem {
  key: string;
  bookId: string;
  title: string;
  location: string;
  expectedQuantity: number;
  actualQuantity: number;
  status: 'matched' | 'missing' | 'extra' | 'damaged';
  lastChecked: string;
  notes: string;
}

const mockData: InventoryItem[] = [
  {
    key: '1',
    bookId: 'B001',
    title: 'Clean Code',
    location: 'Kệ A-01',
    expectedQuantity: 10,
    actualQuantity: 10,
    status: 'matched',
    lastChecked: '2024-01-10',
    notes: ''
  },
  {
    key: '2',
    bookId: 'B002',
    title: 'Sapiens',
    location: 'Kệ A-02',
    expectedQuantity: 5,
    actualQuantity: 4,
    status: 'missing',
    lastChecked: '2024-01-10',
    notes: 'Thiếu 1 cuốn'
  },
  {
    key: '3',
    bookId: 'B003',
    title: 'Dune',
    location: 'Kệ B-01',
    expectedQuantity: 3,
    actualQuantity: 3,
    status: 'matched',
    lastChecked: '2024-01-10',
    notes: ''
  },
  {
    key: '4',
    bookId: 'B004',
    title: 'Design Patterns',
    location: 'Kệ B-02',
    expectedQuantity: 8,
    actualQuantity: 9,
    status: 'extra',
    lastChecked: '2024-01-10',
    notes: 'Thừa 1 cuốn'
  },
  {
    key: '5',
    bookId: 'B005',
    title: 'Refactoring',
    location: 'Kệ C-01',
    expectedQuantity: 6,
    actualQuantity: 5,
    status: 'damaged',
    lastChecked: '2024-01-10',
    notes: '1 cuốn bị hỏng'
  },
];

const InventoryManagement: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<InventoryItem | null>(null);
  const [form] = Form.useForm();

  const columns: ColumnsType<InventoryItem> = [
    {
      title: 'Mã sách',
      dataIndex: 'bookId',
      key: 'bookId',
      width: '100px'
    },
    {
      title: 'Tựa sách',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>
    },
    {
      title: 'Vị trí',
      dataIndex: 'location',
      key: 'location',
      width: '100px'
    },
    {
      title: 'Dự kiến',
      dataIndex: 'expectedQuantity',
      key: 'expectedQuantity',
      width: '80px',
      align: 'center'
    },
    {
      title: 'Thực tế',
      dataIndex: 'actualQuantity',
      key: 'actualQuantity',
      width: '80px',
      align: 'center'
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: '120px',
      render: (status: InventoryItem['status']) => {
        
        const statusConfig: Record<InventoryItem['status'], { color: string; text: string; icon: React.ReactNode }> = {
          matched: { color: 'success', text: 'Đúng', icon: <CheckCircleOutlined /> },
          missing: { color: 'error', text: 'Thiếu', icon: <ExclamationCircleOutlined /> },
          extra: { color: 'warning', text: 'Thừa', icon: <AlertOutlined /> },
          damaged: { color: 'orange', text: 'Hỏng', icon: <ExclamationCircleOutlined /> }
        };
        const config = statusConfig[status];
        return (
          <Tag color={config.color}>
            {config.icon} {config.text}
          </Tag>
        );
      }
    },
    {
      title: 'Lần kiểm tra cuối',
      dataIndex: 'lastChecked',
      key: 'lastChecked',
      width: '120px'
    },
    {
      title: 'Ghi chú',
      dataIndex: 'notes',
      key: 'notes',
      render: (notes) => notes || '-'
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: '120px',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="link"
            icon={<BarcodeOutlined />}
            onClick={() => handleUpdateInventory(record)}
          >
            Cập nhật
          </Button>
        </Space>
      ),
    },
  ];

  const handleUpdateInventory = (record: InventoryItem) => {
    setSelectedRecord(record);
    form.setFieldsValue({
      bookId: record.bookId,
      title: record.title,
      location: record.location,
      expectedQuantity: record.expectedQuantity,
      actualQuantity: record.actualQuantity,
      notes: record.notes
    });
    setIsModalOpen(true);
  };

  const handleSubmitUpdate = (values: any) => {
    console.log('Update inventory:', values);
    message.success('Cập nhật kiểm kê thành công!');
    setIsModalOpen(false);
    form.resetFields();
    setSelectedRecord(null);
  };

  const startNewInventory = () => {
    message.info('Bắt đầu phiên kiểm kê mới...');
  };

  const exportReport = () => {
    message.success('Xuất báo cáo kiểm kê thành công!');
  };

  const totalItems = mockData.length;
  const matchedItems = mockData.filter(item => item.status === 'matched').length;
  const issuesCount = totalItems - matchedItems;
  const accuracyRate = totalItems > 0 ? Math.round((matchedItems / totalItems) * 100) : 0;

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Kiểm kê kho</h2>
          <p style={{ color: '#888', marginTop: 5 }}>Kiểm tra và cập nhật số lượng sách trong kho.</p>
        </div>
        <Space>
          <Button
            icon={<PrinterOutlined />}
            onClick={exportReport}
            style={{ borderRadius: 8 }}
          >
            Xuất báo cáo
          </Button>
          <Button
            type="primary"
            onClick={startNewInventory}
            style={{ borderRadius: 8 }}
          >
            Bắt đầu kiểm kê
          </Button>
        </Space>
      </div>

      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Tổng số đầu sách"
              value={totalItems}
              prefix={<BarcodeOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Đúng số lượng"
              value={matchedItems}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Có vấn đề"
              value={issuesCount}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Độ chính xác"
              value={accuracyRate}
              suffix="%"
              prefix={<AlertOutlined />}
              valueStyle={{ color: accuracyRate > 90 ? '#52c41a' : '#faad14' }}
            />
            <Progress 
                percent={accuracyRate} 
                showInfo={false} 
                strokeColor={accuracyRate > 90 ? '#52c41a' : '#faad14'} 
                size="small"
            />
          </Card>
        </Col>
      </Row>

      <Card bordered={false} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Space size="middle" wrap>
          <Input
            placeholder="Tìm kiếm mã sách, tên sách..."
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            allowClear
          />
          <Select 
            placeholder="Trạng thái" 
            style={{ width: 150 }}
            options={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'matched', label: 'Đúng' },
              { value: 'missing', label: 'Thiếu' },
              { value: 'extra', label: 'Thừa' },
              { value: 'damaged', label: 'Hỏng' },
            ]}
          />
          <Select 
            placeholder="Vị trí" 
            style={{ width: 150 }}
            options={[
              { value: 'all', label: 'Tất cả kệ' },
              { value: 'A', label: 'Kệ A' },
              { value: 'B', label: 'Kệ B' },
              { value: 'C', label: 'Kệ C' },
            ]}
          />
        </Space>
      </Card>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Table
          columns={columns}
          dataSource={mockData}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 1000 }}
        />
      </Card>

      <Modal
        title={<><BarcodeOutlined style={{ marginRight: 8, color: '#1890ff' }} />Cập nhật kiểm kê</>}
        open={isModalOpen}
        onCancel={() => {
            setIsModalOpen(false);
            setSelectedRecord(null);
        }}
        onOk={() => form.submit()}
        okText="Cập nhật"
        cancelText="Hủy"
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmitUpdate} style={{ marginTop: 20 }}>
          <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="bookId" label="Mã sách">
                    <Input disabled />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="location" label="Vị trí">
                    <Input disabled />
                </Form.Item>
              </Col>
          </Row>

          <Form.Item name="title" label="Tựa sách">
            <Input disabled />
          </Form.Item>

          <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="expectedQuantity" label="Số lượng dự kiến">
                    <Input disabled />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                    name="actualQuantity"
                    label="Số lượng thực tế"
                    rules={[{ required: true, message: 'Vui lòng nhập số lượng!' }]}
                >
                    <Input type="number" min={0} />
                </Form.Item>
              </Col>
          </Row>

          <Form.Item name="notes" label="Ghi chú">
            <Input.TextArea rows={3} placeholder="Ghi chú về tình trạng sách..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default InventoryManagement;