import React, { useState } from 'react';
import { Card, Button, Space, Typography, Row, Col, Progress, Tag, Modal, Form, Input, Select, message, Avatar } from 'antd';
import {
  RobotOutlined,
  BookOutlined,
  SearchOutlined,
  ThunderboltOutlined,
  BarChartOutlined,
  FileTextOutlined,
  BulbOutlined,
  ExperimentOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

const AITools: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTool, setSelectedTool] = useState<string>('');
  const [form] = Form.useForm();

  const aiTools = [
    {
      key: 'book-classification',
      title: 'Phân loại sách tự động',
      description: 'AI tự động phân loại sách vào thể loại phù hợp dựa trên nội dung và metadata.',
      icon: <BookOutlined style={{ fontSize: 32, color: '#1890ff' }} />,
      status: 'active',
      accuracy: 94.2,
      usage: '2,450 sách đã xử lý',
      lastUsed: '5 phút trước'
    },
    {
      key: 'smart-search',
      title: 'Tìm kiếm thông minh',
      description: 'Tìm kiếm sách bằng ngôn ngữ tự nhiên, hiểu ngữ cảnh và ý định của người dùng.',
      icon: <SearchOutlined style={{ fontSize: 32, color: '#52c41a' }} />,
      status: 'active',
      accuracy: 91.8,
      usage: '15,230 truy vấn',
      lastUsed: '2 phút trước'
    },
    {
      key: 'recommendation-engine',
      title: 'Động cơ gợi ý sách',
      description: 'Phân tích hành vi đọc để gợi ý sách phù hợp cho từng độc giả.',
      icon: <ThunderboltOutlined style={{ fontSize: 32, color: '#faad14' }} />,
      status: 'active',
      accuracy: 87.5,
      usage: '8,920 gợi ý',
      lastUsed: '1 phút trước'
    },
    {
      key: 'content-analysis',
      title: 'Phân tích nội dung',
      description: 'Tóm tắt nội dung sách, trích xuất từ khóa và phân tích cảm xúc.',
      icon: <FileTextOutlined style={{ fontSize: 32, color: '#f5222d' }} />,
      status: 'training',
      accuracy: 82.3,
      usage: '1,245 tài liệu',
      lastUsed: '10 phút trước'
    },
    {
      key: 'usage-analytics',
      title: 'Phân tích sử dụng',
      description: 'Thống kê và phân tích xu hướng mượn sách, sở thích độc giả.',
      icon: <BarChartOutlined style={{ fontSize: 32, color: '#722ed1' }} />,
      status: 'active',
      accuracy: 96.1,
      usage: '52 báo cáo',
      lastUsed: '30 phút trước'
    },
    {
      key: 'auto-tagging',
      title: 'Gán thẻ tự động',
      description: 'Tự động gán thẻ và từ khóa cho sách mới nhập vào hệ thống.',
      icon: <BulbOutlined style={{ fontSize: 32, color: '#13c2c2' }} />,
      status: 'active',
      accuracy: 89.7,
      usage: '3,180 thẻ đã gán',
      lastUsed: '15 phút trước'
    }
  ];

  const handleToolAction = (toolKey: string, action: string) => {
    setSelectedTool(toolKey);
    const tool = aiTools.find(t => t.key === toolKey);

    switch (action) {
      case 'run':
        message.success(`Đang chạy ${tool?.title}...`);
        break;
      case 'train':
        message.info(`Bắt đầu huấn luyện ${tool?.title}...`);
        break;
      case 'configure':
        setIsModalOpen(true);
        form.setFieldsValue({
          toolName: tool?.title,
          accuracy: tool?.accuracy
        });
        break;
      default:
        break;
    }
  };

  const handleSubmitConfig = (values: any) => {
    console.log('Configure tool:', values);
    message.success('Cấu hình đã được lưu!');
    setIsModalOpen(false);
    form.resetFields();
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Công cụ AI Thủ thư</h2>
        <p style={{ color: '#888', marginTop: 5 }}>Các công cụ AI hỗ trợ tự động hóa quy trình quản lý thư viện.</p>
      </div>

      {/* Thống kê tổng quan */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <RobotOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>6</div>
            <div style={{ color: '#888' }}>Công cụ AI</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <ThunderboltOutlined style={{ fontSize: 32, color: '#52c41a', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>92.6%</div>
            <div style={{ color: '#888' }}>Độ chính xác TB</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <ExperimentOutlined style={{ fontSize: 32, color: '#faad14', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>1</div>
            <div style={{ color: '#888' }}>Đang huấn luyện</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <BarChartOutlined style={{ fontSize: 32, color: '#f5222d', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>30,227</div>
            <div style={{ color: '#888' }}>Tổng xử lý</div>
          </Card>
        </Col>
      </Row>

      {/* Danh sách công cụ AI */}
      <Row gutter={[24, 24]}>
        {aiTools.map(tool => (
          <Col xs={24} md={12} lg={8} key={tool.key}>
            <Card
              bordered={false}
              style={{
                borderRadius: 12,
                height: '100%',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                border: tool.status === 'training' ? '2px solid #faad14' : '1px solid #f0f0f0'
              }}
              bodyStyle={{ padding: 24, display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                {tool.icon}
              </div>

              <Title level={4} style={{ margin: 0, textAlign: 'center', marginBottom: 8 }}>
                {tool.title}
              </Title>

              <Paragraph style={{ color: '#666', marginBottom: 16, flex: 1 }}>
                {tool.description}
              </Paragraph>

              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Text style={{ fontSize: 12, color: '#888' }}>Độ chính xác</Text>
                  <Text style={{ fontSize: 12, fontWeight: 600 }}>{tool.accuracy}%</Text>
                </div>
                <Progress percent={tool.accuracy} showInfo={false} strokeColor="#1890ff" />
              </div>

              <Space direction="vertical" size="small" style={{ width: '100%', marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 12, color: '#888' }}>Trạng thái:</Text>
                  <Tag color={tool.status === 'active' ? 'success' : 'warning'}>
                    {tool.status === 'active' ? 'Hoạt động' : 'Đang huấn luyện'}
                  </Tag>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 12, color: '#888' }}>Sử dụng:</Text>
                  <Text style={{ fontSize: 12, fontWeight: 500 }}>{tool.usage}</Text>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 12, color: '#888' }}>Lần cuối:</Text>
                  <Text style={{ fontSize: 12 }}>{tool.lastUsed}</Text>
                </div>
              </Space>

              <Space direction="vertical" style={{ width: '100%' }}>
                <Button
                  type="primary"
                  block
                  onClick={() => handleToolAction(tool.key, 'run')}
                  style={{ borderRadius: 6 }}
                >
                  Chạy công cụ
                </Button>
                <Space style={{ width: '100%' }}>
                  <Button
                    block
                    onClick={() => handleToolAction(tool.key, 'configure')}
                    style={{ borderRadius: 6 }}
                  >
                    Cấu hình
                  </Button>
                  {tool.status === 'active' && (
                    <Button
                      block
                      onClick={() => handleToolAction(tool.key, 'train')}
                      style={{ borderRadius: 6 }}
                    >
                      Huấn luyện
                    </Button>
                  )}
                </Space>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal cấu hình */}
      <Modal
        title={<><RobotOutlined style={{ marginRight: 8, color: '#1890ff' }} />Cấu hình công cụ AI</>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        okText="Lưu cấu hình"
        cancelText="Hủy"
        width={500}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmitConfig} style={{ marginTop: 20 }}>
          <Form.Item name="toolName" label="Tên công cụ">
            <Input disabled />
          </Form.Item>

          <Form.Item
            name="accuracy"
            label="Ngưỡng độ chính xác tối thiểu (%)"
          >
            <Input type="number" min={0} max={100} />
          </Form.Item>

          <Form.Item
            name="autoRun"
            label="Tự động chạy"
          >
            <Select>
              <Select.Option value="manual">Chỉ khi thủ công</Select.Option>
              <Select.Option value="scheduled">Theo lịch trình</Select.Option>
              <Select.Option value="trigger">Khi có trigger</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="notification"
            label="Thông báo khi hoàn thành"
          >
            <Select>
              <Select.Option value="none">Không thông báo</Select.Option>
              <Select.Option value="email">Email</Select.Option>
              <Select.Option value="system">Thông báo hệ thống</Select.Option>
              <Select.Option value="both">Cả hai</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="description" label="Mô tả bổ sung">
            <Input.TextArea rows={3} placeholder="Mô tả về cách sử dụng công cụ..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AITools;