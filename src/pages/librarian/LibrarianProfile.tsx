import React from 'react';
import { Card, Row, Col, Avatar, Typography, Tag, Divider, Button, List, Space } from 'antd';
import { 
  UserOutlined, 
  MailOutlined, 
  PhoneOutlined, 
  EnvironmentOutlined, 
  CalendarOutlined,
  EditOutlined,
  BookOutlined,
  CheckCircleOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

const LibrarianProfile: React.FC = () => {
  // Dữ liệu giả lập để test giao diện
  const librarianInfo = {
    fullName: "Nguyễn Văn Thủ Thư",
    role: "Thủ thư cao cấp",
    email: "thuthu.ai@library.com",
    phone: "090-123-4567",
    address: "Đại học Công nghệ thông tin, Khu phố 6, P. Linh Trung, Thủ Đức",
    joinDate: "01/01/2023",
    employeeId: "LIB-2023-001",
    status: "Đang hoạt động"
  };

  const stats = [
    { title: "Sách đã quản lý", count: 1250, color: "#52c41a" },
    { title: "Phiếu mượn đã xử lý", count: 480, color: "#1890ff" },
    { title: "Bạn đọc hỗ trợ", count: 320, color: "#722ed1" },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <Row gutter={[24, 24]}>
        {/* CỘT TRÁI: THÔNG TIN CÁ NHÂN */}
        <Col xs={24} md={8}>
          <Card bordered={false} className="shadow-sm text-center" style={{ borderRadius: 12 }}>
            <Avatar 
              size={120} 
              icon={<UserOutlined />} 
              style={{ backgroundColor: '#52c41a', marginBottom: 16 }} 
            />
            <Title level={3} style={{ marginBottom: 4 }}>{librarianInfo.fullName}</Title>
            <Tag color="green" style={{ marginBottom: 16 }}>{librarianInfo.role}</Tag>
            
            <Divider />
            
            <div style={{ textAlign: 'left' }}>
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <div className="flex items-center gap-2">
                  <MailOutlined className="text-gray-400" /> <Text>{librarianInfo.email}</Text>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneOutlined className="text-gray-400" /> <Text>{librarianInfo.phone}</Text>
                </div>
                <div className="flex items-center gap-2">
                  <EnvironmentOutlined className="text-gray-400" /> <Text>{librarianInfo.address}</Text>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarOutlined className="text-gray-400" /> <Text>Ngày tham gia: {librarianInfo.joinDate}</Text>
                </div>
              </Space>
            </div>
            
            <Button type="primary" block icon={<EditOutlined />} style={{ marginTop: 24, borderRadius: 8 }}>
              Chỉnh sửa hồ sơ
            </Button>
          </Card>
        </Col>

        {/* CỘT PHẢI: THỐNG KÊ VÀ HOẠT ĐỘNG */}
        <Col xs={24} md={16}>
          <Row gutter={[16, 16]}>
            {stats.map((item, index) => (
              <Col span={8} key={index}>
                <Card bordered={false} className="shadow-sm text-center" style={{ borderRadius: 12 }}>
                  <Title level={2} style={{ color: item.color, margin: 0 }}>{item.count}</Title>
                  <Text type="secondary">{item.title}</Text>
                </Card>
              </Col>
            ))}
          </Row>

          <Card 
            title={<Title level={4} style={{ margin: 0 }}>Thông tin công việc</Title>} 
            bordered={false} 
            className="shadow-sm" 
            style={{ marginTop: 24, borderRadius: 12 }}
          >
            <List itemLayout="horizontal">
              <List.Item>
                <List.Item.Meta
                  avatar={<BookOutlined style={{ fontSize: 24, color: '#1890ff' }} />}
                  title="Mã nhân viên"
                  description={librarianInfo.employeeId}
                />
              </List.Item>
              <List.Item>
                <List.Item.Meta
                  avatar={<CheckCircleOutlined style={{ fontSize: 24, color: '#52c41a' }} />}
                  title="Trạng thái tài khoản"
                  description={<Tag color="blue">{librarianInfo.status}</Tag>}
                />
              </List.Item>
              <List.Item>
                <List.Item.Meta
                  avatar={<CalendarOutlined style={{ fontSize: 24, color: '#faad14' }} />}
                  title="Ca trực hiện tại"
                  description="Sáng (08:00 - 12:00) - Khu vực A1"
                />
              </List.Item>
            </List>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default LibrarianProfile;