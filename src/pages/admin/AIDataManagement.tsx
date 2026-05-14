import React, { useState } from 'react';

import { Card, Table, Button, Space, Tag, Progress, Modal, Form, Input, Select, Upload, message, Row, Col } from 'antd';
import { RobotOutlined, UploadOutlined, DatabaseOutlined, SyncOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface AIData {
  key: string;
  modelName: string;
  type: 'recommendation' | 'classification' | 'sentiment';
  status: 'training' | 'ready' | 'error';
  accuracy: number;
  lastTrained: string;
  dataSize: string;
}

const mockData: AIData[] = [
  {
    key: '1',
    modelName: 'Book Recommendation AI',
    type: 'recommendation',
    status: 'ready',
    accuracy: 94.2,
    lastTrained: '2024-01-15',
    dataSize: '2.4 GB'
  },
  {
    key: '2',
    modelName: 'Genre Classification',
    type: 'classification',
    status: 'training',
    accuracy: 87.5,
    lastTrained: '2024-01-10',
    dataSize: '1.8 GB'
  },
  {
    key: '3',
    modelName: 'Review Sentiment Analysis',
    type: 'sentiment',
    status: 'ready',
    accuracy: 91.8,
    lastTrained: '2024-01-12',
    dataSize: '956 MB'
  },
];

const AIDataManagement: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const columns: ColumnsType<AIData> = [
    {
      title: 'Tên Model',
      dataIndex: 'modelName',
      key: 'modelName',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>
    },
    {
      title: 'Loại',
      dataIndex: 'type',
      key: 'type',
      render: (type: AIData['type']) => {
        
        const typeMap: Record<AIData['type'], { text: string; color: string }> = {
          recommendation: { text: 'Gợi ý sách', color: 'blue' },
          classification: { text: 'Phân loại', color: 'green' },
          sentiment: { text: 'Phân tích cảm xúc', color: 'orange' }
        };
        const config = typeMap[type];
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: AIData['status']) => {
        
        const statusMap: Record<AIData['status'], { text: string; color: string }> = {
          ready: { text: 'Sẵn sàng', color: 'success' },
          training: { text: 'Đang huấn luyện', color: 'processing' },
          error: { text: 'Lỗi', color: 'error' }
        };
        const config = statusMap[status];
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: 'Độ chính xác',
      dataIndex: 'accuracy',
      key: 'accuracy',
      render: (accuracy) => (
        <div style={{ width: 120 }}>
          <Progress percent={accuracy} size="small" strokeColor={accuracy > 90 ? '#52c41a' : '#1890ff'} />
        </div>
      )
    },
    { title: 'Lần cuối huấn luyện', dataIndex: 'lastTrained', key: 'lastTrained' },
    { title: 'Kích thước dữ liệu', dataIndex: 'dataSize', key: 'dataSize' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" icon={<SyncOutlined />}>
            Huấn luyện lại
          </Button>
          <Button type="link" icon={<DatabaseOutlined />} style={{ color: '#52c41a' }}>
            Dữ liệu
          </Button>
          <Button type="link" danger icon={<DeleteOutlined />}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  const handleAddModel = (values: any) => {
    console.log('Thêm model mới:', values);
    message.success('Model mới đã được thêm thành công!');
    setIsModalOpen(false);
    form.resetFields();
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Quản lý dữ liệu AI</h2>
          <p style={{ color: '#888', marginTop: 5 }}>Quản lý các model AI, dữ liệu huấn luyện và hiệu suất.</p>
        </div>
        <Button
          type="primary"
          icon={<RobotOutlined />}
          onClick={() => setIsModalOpen(true)}
          style={{ borderRadius: 8, height: 40 }}
        >
          Thêm Model mới
        </Button>
      </div>

      
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <RobotOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>3</div>
            <div style={{ color: '#888' }}>Model AI</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <DatabaseOutlined style={{ fontSize: 32, color: '#52c41a', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>5.2 GB</div>
            <div style={{ color: '#888' }}>Tổng dữ liệu</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <SyncOutlined style={{ fontSize: 32, color: '#faad14', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>91.8%</div>
            <div style={{ color: '#888' }}>Độ chính xác TB</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <UploadOutlined style={{ fontSize: 32, color: '#f5222d', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>2</div>
            <div style={{ color: '#888' }}>Đang huấn luyện</div>
          </Card>
        </Col>
      </Row>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Table columns={columns} dataSource={mockData} pagination={{ pageSize: 5 }} />
      </Card>

      <Modal
        title={<><RobotOutlined style={{ marginRight: 8, color: '#1890ff' }} />Thêm Model AI mới</>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        okText="Tạo Model"
        cancelText="Hủy"
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleAddModel} style={{ marginTop: 20 }}>
          <Form.Item
            name="modelName"
            label="Tên Model"
            rules={[{ required: true, message: 'Vui lòng nhập tên model!' }]}
          >
            <Input placeholder="Ví dụ: Book Recommendation v2.0" />
          </Form.Item>
          
          <Form.Item
            name="type"
            label="Loại Model"
            rules={[{ required: true, message: 'Vui lòng chọn loại model!' }]}
          >
            <Select 
              placeholder="Chọn loại model"
              options={[
                { value: 'recommendation', label: 'Gợi ý sách' },
                { value: 'classification', label: 'Phân loại sách' },
                { value: 'sentiment', label: 'Phân tích cảm xúc' },
              ]}
            />
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={3} placeholder="Mô tả về mục đích và cách sử dụng của model..." />
          </Form.Item>
          
          <Form.Item label="Upload dữ liệu huấn luyện">
            <Upload
              accept=".csv,.json,.txt"
              beforeUpload={() => false}
              multiple
            >
              <Button icon={<UploadOutlined />}>Chọn file dữ liệu</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AIDataManagement;