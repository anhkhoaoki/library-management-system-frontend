import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Input, Select, Modal, Form, message, Statistic, Popconfirm, Row, Col } from 'antd';
import { DollarOutlined, SearchOutlined, CheckCircleOutlined, MailOutlined, ExclamationCircleOutlined, CalculatorOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface FineRecord {
  key: string;
  readerId: string;
  readerName: string;
  bookTitle: string;
  dueDate: string;
  returnDate: string;
  daysOverdue: number;
  fineAmount: number;
  status: 'unpaid' | 'paid' | 'waived' | 'overdue';
  paymentDate?: string;
}

const mockData: FineRecord[] = [
  {
    key: '1',
    readerId: 'RD001',
    readerName: 'Nguyễn Văn A',
    bookTitle: 'Clean Code',
    dueDate: '2024-01-05',
    returnDate: '2024-01-08',
    daysOverdue: 3,
    fineAmount: 15000,
    status: 'unpaid'
  },
  {
    key: '2',
    readerId: 'RD002',
    readerName: 'Trần Thị B',
    bookTitle: 'Sapiens',
    dueDate: '2024-01-03',
    returnDate: '2024-01-10',
    daysOverdue: 7,
    fineAmount: 35000,
    status: 'overdue'
  },
  {
    key: '3',
    readerId: 'RD003',
    readerName: 'Lê Văn C',
    bookTitle: 'Design Patterns',
    dueDate: '2024-01-01',
    returnDate: '2024-01-02',
    daysOverdue: 1,
    fineAmount: 5000,
    status: 'paid',
    paymentDate: '2024-01-02'
  },
  {
    key: '4',
    readerId: 'RD004',
    readerName: 'Phạm Thị D',
    bookTitle: 'Refactoring',
    dueDate: '2023-12-28',
    returnDate: '2024-01-05',
    daysOverdue: 8,
    fineAmount: 40000,
    status: 'waived'
  },
];

const FinesManagement: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<FineRecord> = [
    {
      title: 'Mã thẻ',
      dataIndex: 'readerId',
      key: 'readerId',
      width: '100px'
    },
    {
      title: 'Tên độc giả',
      dataIndex: 'readerName',
      key: 'readerName',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>
    },
    {
      title: 'Tên sách',
      dataIndex: 'bookTitle',
      key: 'bookTitle',
      render: (text) => <span style={{ fontStyle: 'italic' }}>{text}</span>
    },
    {
      title: 'Hạn trả',
      dataIndex: 'dueDate',
      key: 'dueDate',
      width: '100px'
    },
    {
      title: 'Ngày trả',
      dataIndex: 'returnDate',
      key: 'returnDate',
      width: '100px'
    },
    {
      title: 'Quá hạn (ngày)',
      dataIndex: 'daysOverdue',
      key: 'daysOverdue',
      width: '120px',
      align: 'center',
      render: (days) => <Tag color={days > 5 ? 'error' : 'warning'}>{days}</Tag>
    },
    {
      title: 'Số tiền phạt',
      dataIndex: 'fineAmount',
      key: 'fineAmount',
      width: '150px',
      align: 'right',
      render: (amount) => <span style={{ fontWeight: 600, color: '#f5222d' }}>{amount.toLocaleString()} VNĐ</span>
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: '150px',
      render: (status: FineRecord['status']) => {
        
        const statusConfig: Record<FineRecord['status'], { color: string; text: string }> = {
          unpaid: { color: 'error', text: 'Chưa thanh toán' },
          paid: { color: 'success', text: 'Đã thanh toán' },
          waived: { color: 'default', text: 'Đã miễn' },
          overdue: { color: 'warning', text: 'Quá hạn' }
        };
        const config = statusConfig[status];
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: '200px',
      fixed: 'right',
      render: (_, record) => (
        <Space size="small">
          {record.status === 'unpaid' && (
            <>
              <Button
                type="link"
                size="small"
                icon={<CheckCircleOutlined />}
                onClick={() => handleMarkAsPaid(record)}
              >
                Thu phí
              </Button>
              <Button
                type="link"
                size="small"
                icon={<MailOutlined />}
                onClick={() => handleSendReminder(record)}
              >
                Nhắc
              </Button>
              <Popconfirm
                title="Miễn phí phạt"
                description="Bạn có chắc chắn muốn miễn phí phạt này?"
                onConfirm={() => handleWaiveFine(record)}
                okText="Đồng ý"
                cancelText="Hủy"
              >
                <Button type="link" size="small" danger>
                  Miễn
                </Button>
              </Popconfirm>
            </>
          )}
        </Space>
      ),
    },
  ];

  const handleMarkAsPaid = (record: FineRecord) => {
    message.success(`Đã thu phí: ${record.fineAmount.toLocaleString()} VNĐ từ ${record.readerName}`);
  };

  const handleSendReminder = (record: FineRecord) => {
    message.success(`Đã gửi email nhắc nhở đến ${record.readerName}`);
  };

  const handleWaiveFine = (record: FineRecord) => {
    message.success(`Đã miễn phí phạt cho độc giả ${record.readerName}`);
  };

  const handleSubmitCalculation = (values: any) => {
    console.log('Calculate fine:', values);
    message.success('Tính phí phạt thành công!');
    setIsModalOpen(false);
    form.resetFields();
  };

  const totalFines = mockData.reduce((sum, item) => sum + item.fineAmount, 0);
  const unpaidFines = mockData.filter(item => item.status === 'unpaid' || item.status === 'overdue').reduce((sum, item) => sum + item.fineAmount, 0);
  const paidFines = mockData.filter(item => item.status === 'paid').reduce((sum, item) => sum + item.fineAmount, 0);
  const overdueCount = mockData.filter(item => item.status === 'overdue').length;

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Quản lý phí & phạt</h2>
          <p style={{ color: '#888', marginTop: 5 }}>Theo dõi và thu phí phạt quá hạn từ độc giả.</p>
        </div>
        <Button
          type="primary"
          icon={<CalculatorOutlined />}
          onClick={() => setIsModalOpen(true)}
          style={{ borderRadius: 8, height: 40 }}
        >
          Tính phí phạt
        </Button>
      </div>

      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Tổng phí phát sinh"
              value={totalFines}
              suffix="đ"
              prefix={<DollarOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Chưa thu"
              value={unpaidFines}
              suffix="đ"
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: '#f5222d' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Đã thu"
              value={paidFines}
              suffix="đ"
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Độc giả quá hạn"
              value={overdueCount}
              prefix={<AlertOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>

      <Card bordered={false} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Space size="middle" wrap>
          <Input
            placeholder="Tìm theo tên độc giả, mã thẻ..."
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            allowClear
          />
          <Select 
            placeholder="Trạng thái" 
            style={{ width: 180 }}
            options={[
                { value: 'all', label: 'Tất cả trạng thái' },
                { value: 'unpaid', label: 'Chưa thanh toán' },
                { value: 'paid', label: 'Đã thanh toán' },
                { value: 'waived', label: 'Đã miễn' },
                { value: 'overdue', label: 'Quá hạn' },
            ]}
          />
        </Space>
      </Card>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Table
          columns={columns}
          dataSource={mockData}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 1200 }}
        />
      </Card>

      <Modal
        title={<><CalculatorOutlined style={{ marginRight: 8, color: '#1890ff' }} />Tính phí phạt</>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        okText="Tính phí"
        cancelText="Hủy"
        width={500}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmitCalculation} style={{ marginTop: 20 }}>
          <Form.Item
            name="readerId"
            label="Mã thẻ độc giả"
            rules={[{ required: true, message: 'Vui lòng nhập mã thẻ!' }]}
          >
            <Input placeholder="Ví dụ: RD001" />
          </Form.Item>

          <Form.Item
            name="bookId"
            label="Mã sách"
            rules={[{ required: true, message: 'Vui lòng nhập mã sách!' }]}
          >
            <Input placeholder="Ví dụ: B001" />
          </Form.Item>

          <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                    name="dueDate"
                    label="Hạn trả"
                    rules={[{ required: true, message: 'Chọn hạn trả!' }]}
                >
                    <Input type="date" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                    name="returnDate"
                    label="Ngày trả thực tế"
                    rules={[{ required: true, message: 'Chọn ngày trả!' }]}
                >
                    <Input type="date" />
                </Form.Item>
              </Col>
          </Row>

          <Form.Item
            name="fineRate"
            label="Mức phạt (VNĐ/ngày)"
            rules={[{ required: true, message: 'Vui lòng nhập mức phạt!' }]}
            initialValue={5000}
          >
            <Input type="number" min={0} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// SỬA LỖI: Thêm AlertOutlined vào import nếu chưa có
import { AlertOutlined } from '@ant-design/icons';

export default FinesManagement;