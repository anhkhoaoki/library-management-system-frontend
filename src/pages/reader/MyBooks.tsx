import React, { useState } from 'react';
import { Card, Row, Col, Button, Space, Tag, Progress, Modal, Typography, Avatar, Badge } from 'antd';
import { BookOutlined, ClockCircleOutlined, CheckCircleOutlined, ExclamationCircleOutlined, EyeOutlined, HeartOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

interface BookItem {
  id: string;
  title: string;
  author: string;
  cover: string;
  borrowDate: string;
  dueDate: string;
  status: 'borrowed' | 'overdue' | 'returned';
  progress?: number;
  category: string;
}

const MyBooks: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const borrowedBooks: BookItem[] = [
    {
      id: '1',
      title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
      author: 'Robert C. Martin',
      cover: 'https://placehold.co/150x220/3498db/FFF?text=Clean+Code',
      borrowDate: '2024-01-10',
      dueDate: '2024-01-24',
      status: 'borrowed',
      progress: 65,
      category: 'CNTT'
    },
    {
      id: '2',
      title: 'Sapiens: Lược sử loài người',
      author: 'Yuval Noah Harari',
      cover: 'https://placehold.co/150x220/e74c3c/FFF?text=Sapiens',
      borrowDate: '2024-01-08',
      dueDate: '2024-01-22',
      status: 'borrowed',
      progress: 30,
      category: 'Lịch sử'
    },
    {
      id: '3',
      title: 'Dune - Xứ cát',
      author: 'Frank Herbert',
      cover: 'https://placehold.co/150x220/9b59b6/FFF?text=Dune',
      borrowDate: '2023-12-28',
      dueDate: '2024-01-11',
      status: 'overdue',
      progress: 80,
      category: 'Khoa học viễn tưởng'
    }
  ];

  const returnedBooks: BookItem[] = [
    {
      id: '4',
      title: 'Design Patterns',
      author: 'Gang of Four',
      cover: 'https://placehold.co/150x220/27ae60/FFF?text=Design+Patterns',
      borrowDate: '2023-12-15',
      dueDate: '2023-12-29',
      status: 'returned',
      category: 'CNTT'
    },
    {
      id: '5',
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt',
      cover: 'https://placehold.co/150x220/f39c12/FFF?text=Pragmatic',
      borrowDate: '2023-12-01',
      dueDate: '2023-12-15',
      status: 'returned',
      category: 'CNTT'
    }
  ];

  const handleViewDetails = (book: BookItem) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'borrowed': return 'blue';
      case 'overdue': return 'red';
      case 'returned': return 'green';
      default: return 'default';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'borrowed': return 'Đang mượn';
      case 'overdue': return 'Quá hạn';
      case 'returned': return 'Đã trả';
      default: return status;
    }
  };

  const getDaysLeft = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Tủ sách của tôi</h2>
        <p style={{ color: '#888', marginTop: 5 }}>Quản lý sách đang mượn và lịch sử mượn trả.</p>
      </div>

      {/* Thống kê nhanh */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <BookOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>{borrowedBooks.length}</div>
            <div style={{ color: '#888' }}>Đang mượn</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <ExclamationCircleOutlined style={{ fontSize: 32, color: '#f5222d', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>
              {borrowedBooks.filter(book => book.status === 'overdue').length}
            </div>
            <div style={{ color: '#888' }}>Quá hạn</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <CheckCircleOutlined style={{ fontSize: 32, color: '#52c41a', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>{returnedBooks.length}</div>
            <div style={{ color: '#888' }}>Đã trả</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <ClockCircleOutlined style={{ fontSize: 32, color: '#faad14', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>
              {borrowedBooks.filter(book => book.status === 'borrowed').length > 0 ?
                Math.min(...borrowedBooks.filter(book => book.status === 'borrowed').map(book => getDaysLeft(book.dueDate))) : 0}
            </div>
            <div style={{ color: '#888' }}>Ngày còn lại ít nhất</div>
          </Card>
        </Col>
      </Row>

      {/* Sách đang mượn */}
      <div style={{ marginBottom: 32 }}>
        <Title level={4} style={{ marginBottom: 16 }}>
          <BookOutlined style={{ marginRight: 8, color: '#1890ff' }} />
          Sách đang mượn
        </Title>
        <Row gutter={[24, 24]}>
          {borrowedBooks.map(book => (
            <Col xs={24} sm={12} md={8} key={book.id}>
              <Badge.Ribbon
                text={getStatusText(book.status)}
                color={getStatusColor(book.status)}
              >
                <Card
                  hoverable
                  style={{ borderRadius: 12, overflow: 'hidden' }}
                  bodyStyle={{ padding: 16 }}
                  actions={[
                    <Button
                      type="text"
                      icon={<EyeOutlined />}
                      onClick={() => handleViewDetails(book)}
                      style={{ border: 'none' }}
                    >
                      Chi tiết
                    </Button>,
                    <Button
                      type="text"
                      icon={<HeartOutlined />}
                      style={{ border: 'none', color: '#f5222d' }}
                    >
                      Yêu thích
                    </Button>
                  ]}
                >
                  <Row gutter={16}>
                    <Col span={8}>
                      <img
                        alt={book.title}
                        src={book.cover}
                        style={{ width: '100%', borderRadius: 8, objectFit: 'cover' }}
                      />
                    </Col>
                    <Col span={16}>
                      <Title level={5} style={{ margin: 0, fontSize: 14 }}>
                        {book.title}
                      </Title>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {book.author}
                      </Text>
                      <div style={{ marginTop: 8 }}>
                        <Tag color="blue" size="small">{book.category}</Tag>
                      </div>
                      <div style={{ marginTop: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <Text style={{ fontSize: 12, color: '#888' }}>Tiến độ đọc</Text>
                          <Text style={{ fontSize: 12 }}>{book.progress}%</Text>
                        </div>
                        <Progress percent={book.progress} showInfo={false} size="small" />
                      </div>
                      <div style={{ marginTop: 8 }}>
                        <Text style={{ fontSize: 12, color: '#888' }}>
                          Hạn trả: {book.dueDate}
                        </Text>
                        {book.status === 'borrowed' && (
                          <div style={{ marginTop: 4 }}>
                            <Text style={{
                              fontSize: 12,
                              color: getDaysLeft(book.dueDate) > 0 ? '#52c41a' : '#f5222d'
                            }}>
                              Còn {Math.abs(getDaysLeft(book.dueDate))} ngày
                            </Text>
                          </div>
                        )}
                      </div>
                    </Col>
                  </Row>
                </Card>
              </Badge.Ribbon>
            </Col>
          ))}
        </Row>
      </div>

      {/* Lịch sử mượn sách */}
      <div>
        <Title level={4} style={{ marginBottom: 16 }}>
          <CheckCircleOutlined style={{ marginRight: 8, color: '#52c41a' }} />
          Lịch sử mượn sách
        </Title>
        <Row gutter={[24, 24]}>
          {returnedBooks.map(book => (
            <Col xs={24} sm={12} md={6} key={book.id}>
              <Card
                hoverable
                style={{ borderRadius: 12, overflow: 'hidden' }}
                bodyStyle={{ padding: 16 }}
                cover={
                  <img
                    alt={book.title}
                    src={book.cover}
                    style={{ height: 200, objectFit: 'cover' }}
                  />
                }
              >
                <Card.Meta
                  title={<Text style={{ fontSize: 14 }}>{book.title}</Text>}
                  description={
                    <div>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {book.author}
                      </Text>
                      <div style={{ marginTop: 8 }}>
                        <Tag color="green" size="small">Đã trả</Tag>
                      </div>
                      <div style={{ marginTop: 4 }}>
                        <Text style={{ fontSize: 11, color: '#888' }}>
                          Mượn: {book.borrowDate} - Trả: {book.dueDate}
                        </Text>
                      </div>
                    </div>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Modal chi tiết sách */}
      <Modal
        title="Chi tiết sách"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setIsModalOpen(false)}>
            Đóng
          </Button>
        ]}
        width={600}
      >
        {selectedBook && (
          <div>
            <Row gutter={24}>
              <Col span={10}>
                <img
                  alt={selectedBook.title}
                  src={selectedBook.cover}
                  style={{ width: '100%', borderRadius: 8 }}
                />
              </Col>
              <Col span={14}>
                <Title level={4}>{selectedBook.title}</Title>
                <Text type="secondary">{selectedBook.author}</Text>
                <div style={{ marginTop: 16 }}>
                  <div style={{ marginBottom: 8 }}>
                    <Text strong>Thể loại: </Text>
                    <Tag color="blue">{selectedBook.category}</Tag>
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <Text strong>Ngày mượn: </Text>
                    <Text>{selectedBook.borrowDate}</Text>
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <Text strong>Hạn trả: </Text>
                    <Text style={{ color: selectedBook.status === 'overdue' ? '#f5222d' : '#000' }}>
                      {selectedBook.dueDate}
                    </Text>
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <Text strong>Trạng thái: </Text>
                    <Tag color={getStatusColor(selectedBook.status)}>
                      {getStatusText(selectedBook.status)}
                    </Tag>
                  </div>
                  {selectedBook.progress && (
                    <div>
                      <Text strong>Tiến độ đọc: </Text>
                      <div style={{ marginTop: 8 }}>
                        <Progress percent={selectedBook.progress} />
                      </div>
                    </div>
                  )}
                </div>
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MyBooks;