import React from 'react';
import { Card, Row, Col, Typography, Tag, Button, Empty, Space, Tooltip } from 'antd';
import { ThunderboltOutlined, InfoCircleOutlined, StarOutlined, BookOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const suggestedBooks = [
  {
    id: 1,
    title: "Học máy không khó",
    author: "Phạm Hoàng Anh",
    reason: "Vì bạn đã đọc 'Toán học cho AI'",
    tags: ["AI", "Machine Learning"],
    confidence: 95
  },
  {
    id: 2,
    title: "Dữ liệu lớn và Tương lai",
    author: "Bernard Marr",
    reason: "Dựa trên xu hướng tìm kiếm gần đây của bạn",
    tags: ["Big Data", "Tech"],
    confidence: 88
  }
];

export default function AISmartSuggest() {
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: 30, textAlign: 'center' }}>
        <Title level={2}>
          <ThunderboltOutlined style={{ color: '#faad14', marginRight: 10 }} />
          AI Gợi ý Cá nhân hóa
        </Title>
        <Text type="secondary">
          Hệ thống AI phân tích thói quen đọc của bạn để đưa ra những đề xuất phù hợp nhất.
        </Text>
      </div>

      <Row gutter={[24, 24]}>
        {suggestedBooks.length > 0 ? (
          suggestedBooks.map(book => (
            <Col xs={24} md={12} key={book.id}>
              <Card 
                hoverable 
                style={{ borderRadius: 12, borderLeft: '5px solid #1890ff' }}
                actions={[
                  <Button type="primary" icon={<BookOutlined />}>Mượn ngay</Button>,
                  <Button>Xem chi tiết</Button>
                ]}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Title level={4} style={{ margin: 0 }}>{book.title}</Title>
                  <Tooltip title="Độ tin cậy của AI">
                    <Tag color="orange">{book.confidence}% Match</Tag>
                  </Tooltip>
                </div>
                <Text type="secondary">Tác giả: {book.author}</Text>
                
                <div style={{ marginTop: 15, padding: '10px', background: '#f5f5f5', borderRadius: 8 }}>
                  <Space>
                    <StarOutlined style={{ color: '#faad14' }} />
                    <Text italic style={{ fontSize: 13 }}>{book.reason}</Text>
                  </Space>
                </div>

                <div style={{ marginTop: 15 }}>
                  {book.tags.map(tag => (
                    <Tag key={tag} color="blue">{tag}</Tag>
                  ))}
                </div>
              </Card>
            </Col>
          ))
        ) : (
          <Col span={24}>
            <Empty description="AI đang học thói quen của bạn, hãy mượn thêm sách để có gợi ý chính xác!" />
          </Col>
        )}
      </Row>
    </div>
  );
}