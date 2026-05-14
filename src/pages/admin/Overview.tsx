import React from 'react';
import { Row, Col, Card, Statistic, Typography, Table, Tag, Progress, Space } from 'antd';
import { 
  UserOutlined, 
  LineChartOutlined, 
  SafetyCertificateOutlined, 
  CloudServerOutlined,
  ArrowUpOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

// Mock data cho danh sách hoạt động gần đây
const recentLogs = [
  { key: '1', user: 'Librarian_01', action: 'Cập nhật kho sách', time: '5 phút trước', status: 'Thành công' },
  { key: '2', user: 'System_AI', action: 'Huấn luyện lại mô hình gợi ý', time: '15 phút trước', status: 'Hoàn tất' },
  { key: '3', user: 'Admin', action: 'Cấp quyền tài khoản mới', time: '1 giờ trước', status: 'Thành công' },
  { key: '4', user: 'Reader_122', action: 'Truy cập trái phép bị chặn', time: '2 giờ trước', status: 'Cảnh báo' },
];

export default function AdminOverview() {
  return (
    <div>
      <Title level={3}>Tổng quan Quản trị Hệ thống</Title>
      <Text type="secondary">Giám sát hiệu suất vận hành, người dùng và trí tuệ nhân tạo.</Text>

      {/* THỐNG KÊ TỔNG QUÁT */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false}>
            <Statistic
              title="Tổng người dùng"
              value={1528}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false}>
            <Statistic
              title="Lượt truy cập hôm nay"
              value={342}
              prefix={<LineChartOutlined />}
              suffix={<ArrowUpOutlined style={{ fontSize: 14 }} />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false}>
            <Statistic
              title="Tỉ lệ AI phản hồi đúng"
              value={96.8}
              precision={1}
              prefix={<ThunderboltOutlined />}
              suffix="%"
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false}>
            <Statistic
              title="Trạng thái máy chủ"
              value="Ổn định"
              prefix={<CloudServerOutlined />}
              valueStyle={{ color: '#52c41a', fontSize: 20 }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        {/* BIỂU ĐỒ TRẠNG THÁI AI (DÙNG PROGRESS GIẢ LẬP) */}
        <Col xs={24} lg={10}>
          <Card title="Hiệu năng Trí tuệ nhân tạo">
            <Space direction="vertical" style={{ width: '100%' }} size="large">
              <div>
                <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                  <Text>Độ chính xác Chatbot</Text>
                  <Text strong>92%</Text>
                </div>
                <Progress percent={92} strokeColor="#1890ff" />
              </div>
              <div>
                <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                  <Text>Tỉ lệ gợi ý sách thành công</Text>
                  <Text strong>85%</Text>
                </div>
                <Progress percent={85} strokeColor="#52c41a" />
              </div>
              <div>
                <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                  <Text>Tốc độ xử lý ngôn ngữ (NLP)</Text>
                  <Text strong>98%</Text>
                </div>
                <Progress percent={98} strokeColor="#faad14" />
              </div>
            </Space>
          </Card>
        </Col>

        {/* NHẬT KÝ HOẠT ĐỘNG GẦN ĐÂY */}
        <Col xs={24} lg={14}>
          <Card title="Nhật ký hoạt động hệ thống">
            <Table 
              dataSource={recentLogs} 
              pagination={false} 
              size="middle"
              columns={[
                { title: 'Người dùng', dataIndex: 'user', key: 'user' },
                { title: 'Hành động', dataIndex: 'action', key: 'action' },
                { title: 'Thời gian', dataIndex: 'time', key: 'time' },
                { 
                  title: 'Trạng thái', 
                  dataIndex: 'status', 
                  key: 'status',
                  render: (status) => (
                    <Tag color={status === 'Cảnh báo' ? 'volcano' : 'green'}>{status}</Tag>
                  )
                },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}