import React, { useState } from 'react';
import { 
  Card, Avatar, Typography, Row, Col, 
  Descriptions, Tag, Tabs, Table, Button, Switch, Divider, Space 
} from 'antd';
import { 
  UserOutlined, EditOutlined, BookOutlined, 
  HistoryOutlined, SettingOutlined, CheckCircleOutlined, SyncOutlined 
} from '@ant-design/icons';

const { Title, Text } = Typography;

// --- DỮ LIỆU GIẢ LẬP (MOCK DATA) ---
const userInfo = {
  name: 'Nguyễn Đình Độc Giả',
  cardId: 'LIB-2024-8901',
  email: 'docgia.nguyen@example.com',
  phone: '0901 234 567',
  address: 'Khu phố 6, Linh Trung, Thủ Đức, TP.HCM',
  joinDate: '15/08/2023',
  validUntil: '15/08/2025',
  membership: 'Thành viên Vàng',
  stats: {
    totalBorrowed: 42,
    currentlyHolding: 3,
    overdue: 0
  }
};

const currentLoans = [
  {
    key: '1',
    title: 'Clean Architecture',
    borrowDate: '01/05/2026',
    dueDate: '15/05/2026',
    status: 'Đang mượn',
  },
  {
    key: '2',
    title: 'Design Patterns',
    borrowDate: '05/05/2026',
    dueDate: '19/05/2026',
    status: 'Đang mượn',
  },
  {
    key: '3',
    title: 'Tâm lý học hành vi',
    borrowDate: '20/04/2026',
    dueDate: '04/05/2026',
    status: 'Sắp đến hạn',
  }
];

export default function ReaderProfile() {
  const [aiEnabled, setAiEnabled] = useState(true);

  // Cột cho bảng lịch sử mượn
  const columns = [
    {
      title: 'Tên sách',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => <Text strong>{text}</Text>,
    },
    {
      title: 'Ngày mượn',
      dataIndex: 'borrowDate',
      key: 'borrowDate',
    },
    {
      title: 'Hạn trả',
      dataIndex: 'dueDate',
      key: 'dueDate',
    },
    {
      title: 'Trạng thái',
      key: 'status',
      dataIndex: 'status',
      render: (status: string) => {
        let color = status === 'Đang mượn' ? 'green' : 'volcano';
        let icon = status === 'Đang mượn' ? <CheckCircleOutlined /> : <SyncOutlined spin />;
        return <Tag color={color} icon={icon}>{status}</Tag>;
      },
    },
  ];

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <Row gutter={[24, 24]}>
        {/* CỘT TRÁI: TÓM TẮT THÔNG TIN */}
        <Col xs={24} md={8}>
          <Card 
            style={{ textAlign: 'center', borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
            actions={[
              <Button type="text" icon={<EditOutlined />} key="edit">Cập nhật hồ sơ</Button>
            ]}
          >
            <Avatar size={100} icon={<UserOutlined />} style={{ backgroundColor: '#1890ff', marginBottom: 16 }} />
            <Title level={4} style={{ marginBottom: 4 }}>{userInfo.name}</Title>
            <Tag color="gold" style={{ marginBottom: 16, padding: '2px 10px', fontSize: 13 }}>
              {userInfo.membership}
            </Tag>
            
            <div style={{ backgroundColor: '#fafafa', padding: '16px', borderRadius: 8, textAlign: 'left' }}>
              <Text type="secondary" style={{ fontSize: 12 }}>Mã Thẻ Thư Viện</Text>
              <Title level={5} style={{ marginTop: 0, color: '#1890ff' }}>{userInfo.cardId}</Title>
              
              <Divider style={{ margin: '12px 0' }} />
              
              <Row>
                <Col span={8} style={{ textAlign: 'center' }}>
                  <Title level={4} style={{ margin: 0 }}>{userInfo.stats.totalBorrowed}</Title>
                  <Text type="secondary" style={{ fontSize: 12 }}>Đã mượn</Text>
                </Col>
                <Col span={8} style={{ textAlign: 'center' }}>
                  <Title level={4} style={{ margin: 0, color: '#faad14' }}>{userInfo.stats.currentlyHolding}</Title>
                  <Text type="secondary" style={{ fontSize: 12 }}>Đang giữ</Text>
                </Col>
                <Col span={8} style={{ textAlign: 'center' }}>
                  <Title level={4} style={{ margin: 0, color: userInfo.stats.overdue > 0 ? '#cf1322' : '#52c41a' }}>
                    {userInfo.stats.overdue}
                  </Title>
                  <Text type="secondary" style={{ fontSize: 12 }}>Quá hạn</Text>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>

        {/* CỘT PHẢI: CHI TIẾT & CÀI ĐẶT */}
        <Col xs={24} md={16}>
          <Card style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', height: '100%' }}>
            <Tabs defaultActiveKey="1" items={[
              {
                key: '1',
                label: <span><UserOutlined /> Thông tin cá nhân</span>,
                children: (
                  <Descriptions column={1} labelStyle={{ fontWeight: 600, width: '150px' }} bordered size="middle">
                    <Descriptions.Item label="Họ và tên">{userInfo.name}</Descriptions.Item>
                    <Descriptions.Item label="Email">{userInfo.email}</Descriptions.Item>
                    <Descriptions.Item label="Số điện thoại">{userInfo.phone}</Descriptions.Item>
                    <Descriptions.Item label="Địa chỉ">{userInfo.address}</Descriptions.Item>
                    <Descriptions.Item label="Ngày đăng ký">{userInfo.joinDate}</Descriptions.Item>
                    <Descriptions.Item label="Thẻ có giá trị đến">
                      <Text type="success" strong>{userInfo.validUntil}</Text>
                    </Descriptions.Item>
                  </Descriptions>
                ),
              },
              {
                key: '2',
                label: <span><HistoryOutlined /> Sách đang mượn</span>,
                children: (
                  <>
                    <div style={{ marginBottom: 16 }}>
                      <Text type="secondary">Danh sách các tài liệu bạn đang giữ. Vui lòng trả sách đúng hạn để tránh phí phạt.</Text>
                    </div>
                    <Table 
                      columns={columns} 
                      dataSource={currentLoans} 
                      pagination={false} 
                      bordered
                    />
                  </>
                ),
              },
              {
                key: '3',
                label: <span><SettingOutlined /> Trải nghiệm AI</span>,
                children: (
                  <div style={{ padding: '10px 0' }}>
                    <Title level={5}>Cá nhân hóa bằng Trí tuệ nhân tạo</Title>
                    <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                      Hệ thống có thể phân tích lịch sử mượn trả và ngành học để đưa ra gợi ý sách chính xác nhất cho bạn.
                    </Text>
                    
                    <Space direction="vertical" style={{ width: '100%' }} size="large">
                      <Row align="middle" justify="space-between">
                        <Col>
                          <Text strong>Cho phép AI phân tích lịch sử đọc</Text>
                          <br />
                          <Text type="secondary" style={{ fontSize: 13 }}>Dữ liệu của bạn được bảo mật và chỉ dùng để cải thiện gợi ý nội bộ.</Text>
                        </Col>
                        <Col>
                          <Switch checked={aiEnabled} onChange={(checked) => setAiEnabled(checked)} />
                        </Col>
                      </Row>
                      <Divider style={{ margin: 0 }} />
                      <Row align="middle" justify="space-between">
                        <Col>
                          <Text strong>Nhận bản tin sách gợi ý hàng tuần qua Email</Text>
                          <br />
                          <Text type="secondary" style={{ fontSize: 13 }}>Trợ lý AI sẽ tổng hợp và gửi 5 cuốn sách phù hợp nhất vào mỗi sáng thứ Hai.</Text>
                        </Col>
                        <Col>
                          <Switch defaultChecked />
                        </Col>
                      </Row>
                    </Space>
                  </div>
                ),
              }
            ]} />
          </Card>
        </Col>
      </Row>
    </div>
  );
}