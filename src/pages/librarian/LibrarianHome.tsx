import React from 'react';
import { Row, Col, Card, Statistic, Typography, List, Tag, Button, Space } from 'antd';
import { 
  BookOutlined, 
  SyncOutlined, 
  ExclamationCircleOutlined, 
  UserOutlined,
  ArrowUpOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

const mockRequests = [
  { id: 1, reader: 'Nguyễn Văn A', book: 'Lập trình React mẫu', date: '10 phút trước' },
  { id: 2, reader: 'Trần Thị B', book: 'Trí tuệ nhân tạo', date: '25 phút trước' },
  { id: 3, reader: 'Lê Văn C', book: 'Cơ sở dữ liệu', date: '1 giờ trước' },
];

export default function LibrarianHome() {
  return (
    <div>
      <Title level={3}>Bảng điều khiển Thủ thư</Title>
      <Text type="secondary">Chào mừng trở lại! Dưới đây là tình hình thư viện hôm nay.</Text>

      {/* THỐNG KÊ NHANH */}
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic
              title="Tổng số đầu sách"
              value={1250}
              prefix={<BookOutlined style={{ color: '#1890ff' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic
              title="Đang cho mượn"
              value={456}
              valueStyle={{ color: '#3f8600' }}
              prefix={<SyncOutlined spin style={{ color: '#3f8600' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic
              title="Sách quá hạn"
              value={12}
              valueStyle={{ color: '#cf1322' }}
              prefix={<ExclamationCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card bordered={false} className="shadow-sm">
            <Statistic
              title="Bạn đọc mới (tháng)"
              value={85}
              prefix={<UserOutlined style={{ color: '#722ed1' }} />}
              suffix={<ArrowUpOutlined style={{ fontSize: 14 }} />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        {/* DANH SÁCH YÊU CẦU MƯỢN MỚI */}
        <Col xs={24} lg={16}>
          <Card title="Yêu cầu mượn sách mới" extra={<Button type="link">Xem tất cả</Button>}>
            <List
              itemLayout="horizontal"
              dataSource={mockRequests}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button type="primary" size="small" ghost icon={<CheckCircleOutlined />}>Duyệt</Button>,
                    <Button size="small" danger ghost>Từ chối</Button>
                  ]}
                >
                  <List.Item.Meta
                    avatar={<Avatar icon={<UserOutlined />} />}
                    title={<Text strong>{item.reader}</Text>}
                    description={
                      <span>Muốn mượn cuốn: <Text code>{item.book}</Text> - <small>{item.date}</small></span>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* TRẠNG THÁI HỆ THỐNG AI */}
        <Col xs={24} lg={8}>
          <Card title="Trình trạng Dữ liệu AI">
            <Space direction="vertical" style={{ width: '100%' }}>
              <div className="flex justify-between">
                <Text>Độ chính xác gợi ý:</Text>
                <Tag color="processing">94.2%</Tag>
              </div>
              <div className="flex justify-between">
                <Text>Dữ liệu đã học:</Text>
                <Tag color="blue">4,200 hành vi</Tag>
              </div>
              <div className="flex justify-between">
                <Text>Phản hồi Chatbot:</Text>
                <Tag color="success">Ổn định</Tag>
              </div>
              <Button type="dashed" block style={{ marginTop: 10 }}>Cập nhật lại mô hình AI</Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

// Cần import thêm Avatar từ antd nếu báo lỗi nhé
import { Avatar } from 'antd';