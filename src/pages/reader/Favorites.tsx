import React, { useState } from 'react';
import { Card, Row, Col, Button, Space, Tag, Modal, Typography, Avatar, message, Popconfirm } from 'antd';
import { HeartOutlined, HeartFilled, BookOutlined, StarOutlined, DeleteOutlined, ShareAltOutlined } from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

interface FavoriteBook {
  id: string;
  title: string;
  author: string;
  cover: string;
  category: string;
  rating: number;
  description: string;
  addedDate: string;
  availability: 'available' | 'borrowed' | 'reserved';
}

const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState<FavoriteBook[]>([
    {
      id: '1',
      title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
      author: 'Robert C. Martin',
      cover: 'https://placehold.co/150x220/3498db/FFF?text=Clean+Code',
      category: 'CNTT',
      rating: 4.8,
      description: 'Cuốn sách kinh điển về viết code sạch, dễ đọc và dễ bảo trì.',
      addedDate: '2024-01-10',
      availability: 'available'
    },
    {
      id: '2',
      title: 'Sapiens: Lược sử loài người',
      author: 'Yuval Noah Harari',
      cover: 'https://placehold.co/150x220/e74c3c/FFF?text=Sapiens',
      category: 'Lịch sử',
      rating: 4.6,
      description: 'Lược sử về loài người từ thời kỳ đồ đá đến thời hiện đại.',
      addedDate: '2024-01-08',
      availability: 'borrowed'
    },
    {
      id: '3',
      title: 'Dune - Xứ cát',
      author: 'Frank Herbert',
      cover: 'https://placehold.co/150x220/9b59b6/FFF?text=Dune',
      category: 'Khoa học viễn tưởng',
      rating: 4.7,
      description: 'Tiểu thuyết khoa học viễn tưởng kinh điển về hành tinh sa mạc.',
      addedDate: '2024-01-05',
      availability: 'available'
    },
    {
      id: '4',
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt & David Thomas',
      cover: 'https://placehold.co/150x220/27ae60/FFF?text=Pragmatic',
      category: 'CNTT',
      rating: 4.5,
      description: 'Hướng dẫn thực tế về phát triển phần mềm chuyên nghiệp.',
      addedDate: '2024-01-03',
      availability: 'reserved'
    },
    {
      id: '5',
      title: 'Thinking, Fast and Slow',
      author: 'Daniel Kahneman',
      cover: 'https://placehold.co/150x220/f39c12/FFF?text=Thinking',
      category: 'Tâm lý học',
      rating: 4.4,
      description: 'Khám phá hai hệ thống tư duy của con người.',
      addedDate: '2024-01-01',
      availability: 'available'
    },
    {
      id: '6',
      title: 'The Design of Everyday Things',
      author: 'Don Norman',
      cover: 'https://placehold.co/150x220/8e44ad/FFF?text=Design',
      category: 'Thiết kế',
      rating: 4.3,
      description: 'Nguyên tắc thiết kế các sản phẩm hàng ngày.',
      addedDate: '2023-12-28',
      availability: 'available'
    }
  ]);

  const [selectedBook, setSelectedBook] = useState<FavoriteBook | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRemoveFavorite = (bookId: string) => {
    setFavorites(favorites.filter(book => book.id !== bookId));
    message.success('Đã xóa khỏi danh sách yêu thích');
  };

  const handleBorrowBook = (book: FavoriteBook) => {
    if (book.availability === 'available') {
      message.success(`Đã đăng ký mượn "${book.title}"`);
    } else if (book.availability === 'borrowed') {
      message.warning('Sách hiện đang được mượn. Bạn có thể đặt trước.');
    } else {
      message.info('Sách đã được đặt trước. Bạn sẽ được thông báo khi có sẵn.');
    }
  };

  const handleShareBook = (book: FavoriteBook) => {
    // Mock share functionality
    navigator.clipboard.writeText(`Check out this book: ${book.title} by ${book.author}`);
    message.success('Đã sao chép liên kết chia sẻ!');
  };

  const handleViewDetails = (book: FavoriteBook) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'available': return 'success';
      case 'borrowed': return 'warning';
      case 'reserved': return 'error';
      default: return 'default';
    }
  };

  const getAvailabilityText = (availability: string) => {
    switch (availability) {
      case 'available': return 'Có sẵn';
      case 'borrowed': return 'Đang mượn';
      case 'reserved': return 'Đã đặt trước';
      default: return availability;
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div>
        {[...Array(5)].map((_, index) => (
          <StarOutlined
            key={index}
            style={{
              color: index < Math.floor(rating) ? '#faad14' : '#d9d9d9',
              fontSize: 12,
              marginRight: 2
            }}
          />
        ))}
        <Text style={{ fontSize: 12, marginLeft: 4 }}>{rating}</Text>
      </div>
    );
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Sách yêu thích</h2>
        <p style={{ color: '#888', marginTop: 5 }}>Bộ sưu tập sách bạn đã đánh dấu yêu thích.</p>
      </div>

      {/* Thống kê */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <HeartFilled style={{ fontSize: 32, color: '#f5222d', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>{favorites.length}</div>
            <div style={{ color: '#888' }}>Sách yêu thích</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <BookOutlined style={{ fontSize: 32, color: '#52c41a', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>
              {favorites.filter(book => book.availability === 'available').length}
            </div>
            <div style={{ color: '#888' }}>Có sẵn</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <StarOutlined style={{ fontSize: 32, color: '#faad14', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>
              {(favorites.reduce((sum, book) => sum + book.rating, 0) / favorites.length).toFixed(1)}
            </div>
            <div style={{ color: '#888' }}>Đánh giá TB</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <ShareAltOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>
              {favorites.filter(book => ['CNTT', 'Thiết kế'].includes(book.category)).length}
            </div>
            <div style={{ color: '#888' }}>CNTT/Thiết kế</div>
          </Card>
        </Col>
      </Row>

      {/* Danh sách sách yêu thích */}
      <Row gutter={[24, 24]}>
        {favorites.map(book => (
          <Col xs={24} sm={12} md={8} lg={6} key={book.id}>
            <Card
              hoverable
              style={{
                borderRadius: 12,
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
              }}
              bodyStyle={{ padding: 16 }}
              cover={
                <div style={{ position: 'relative' }}>
                  <img
                    alt={book.title}
                    src={book.cover}
                    style={{ height: 200, objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    background: 'rgba(245, 34, 45, 0.9)',
                    borderRadius: '50%',
                    width: 32,
                    height: 32,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <HeartFilled style={{ color: 'white', fontSize: 16 }} />
                  </div>
                </div>
              }
              actions={[
                <Button
                  type="text"
                  onClick={() => handleViewDetails(book)}
                  style={{ border: 'none' }}
                >
                  Chi tiết
                </Button>,
                <Button
                  type="text"
                  onClick={() => handleBorrowBook(book)}
                  style={{
                    border: 'none',
                    color: book.availability === 'available' ? '#52c41a' : '#faad14'
                  }}
                >
                  {book.availability === 'available' ? 'Mượn sách' : 'Đặt trước'}
                </Button>,
                <Button
                  type="text"
                  icon={<ShareAltOutlined />}
                  onClick={() => handleShareBook(book)}
                  style={{ border: 'none' }}
                >
                  Chia sẻ
                </Button>,
                <Popconfirm
                  title="Xóa khỏi danh sách yêu thích?"
                  onConfirm={() => handleRemoveFavorite(book.id)}
                  okText="Xóa"
                  cancelText="Hủy"
                >
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    style={{ border: 'none' }}
                  >
                    Xóa
                  </Button>
                </Popconfirm>
              ]}
            >
              <Card.Meta
                title={
                  <div>
                    <Text style={{ fontSize: 14, fontWeight: 600 }} ellipsis={{ tooltip: book.title }}>
                      {book.title}
                    </Text>
                  </div>
                }
                description={
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {book.author}
                    </Text>
                    <div style={{ marginTop: 8 }}>
                      {renderStars(book.rating)}
                    </div>
                    <div style={{ marginTop: 8 }}>
                      <Tag color="blue" size="small">{book.category}</Tag>
                      <Tag
                        color={getAvailabilityColor(book.availability)}
                        size="small"
                        style={{ marginLeft: 4 }}
                      >
                        {getAvailabilityText(book.availability)}
                      </Tag>
                    </div>
                    <div style={{ marginTop: 4 }}>
                      <Text style={{ fontSize: 11, color: '#888' }}>
                        Thêm vào: {book.addedDate}
                      </Text>
                    </div>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal chi tiết sách */}
      <Modal
        title={
          <Space>
            <HeartFilled style={{ color: '#f5222d' }} />
            Chi tiết sách yêu thích
          </Space>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="borrow" type="primary" onClick={() => selectedBook && handleBorrowBook(selectedBook)}>
            {selectedBook?.availability === 'available' ? 'Mượn sách' : 'Đặt trước'}
          </Button>,
          <Button key="share" icon={<ShareAltOutlined />} onClick={() => selectedBook && handleShareBook(selectedBook)}>
            Chia sẻ
          </Button>,
          <Button key="close" onClick={() => setIsModalOpen(false)}>
            Đóng
          </Button>
        ]}
        width={700}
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
                <Text type="secondary" style={{ fontSize: 16 }}>{selectedBook.author}</Text>

                <div style={{ marginTop: 16 }}>
                  <Space size="large">
                    <div>
                      <Text strong>Thể loại:</Text>
                      <br />
                      <Tag color="blue">{selectedBook.category}</Tag>
                    </div>
                    <div>
                      <Text strong>Đánh giá:</Text>
                      <br />
                      {renderStars(selectedBook.rating)}
                    </div>
                    <div>
                      <Text strong>Tình trạng:</Text>
                      <br />
                      <Tag color={getAvailabilityColor(selectedBook.availability)}>
                        {getAvailabilityText(selectedBook.availability)}
                      </Tag>
                    </div>
                  </Space>
                </div>

                <div style={{ marginTop: 16 }}>
                  <Text strong>Mô tả:</Text>
                  <Paragraph style={{ marginTop: 8 }}>
                    {selectedBook.description}
                  </Paragraph>
                </div>

                <div style={{ marginTop: 16 }}>
                  <Text style={{ color: '#888', fontSize: 12 }}>
                    Thêm vào danh sách yêu thích: {selectedBook.addedDate}
                  </Text>
                </div>
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Favorites;