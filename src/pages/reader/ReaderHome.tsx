import React from 'react'; 
import { Input, Typography, Row, Col, Card, Button, Tag, Space, Badge } from 'antd';
import { 
  SearchOutlined, 
  ThunderboltOutlined, 
  BookOutlined, 
  FireOutlined,
  StarOutlined 
} from '@ant-design/icons';

const { Title, Text } = Typography;
const { Search } = Input;
const { Meta } = Card;

// --- DỮ LIỆU GIẢ LẬP (MOCK DATA) ---
const aiSuggestedBooks = [
  {
    id: 1,
    title: "Trí Tuệ Nhân Tạo Cơ Bản",
    author: "Kevin Warwick",
    cover: "https://placehold.co/150x220/2c3e50/FFF?text=AI+Book",
    match: "98%",
    reason: "Vì bạn đã mượn 'Machine Learning cơ bản'"
  },
  {
    id: 2,
    title: "Clean Code",
    author: "Robert C. Martin",
    cover: "https://placehold.co/150x220/27ae60/FFF?text=Clean+Code",
    match: "92%",
    reason: "Phù hợp với chuyên ngành CNTT của bạn"
  },
  {
    id: 3,
    title: "Tâm Lý Học Tội Phạm",
    author: "Stanton E. Samenow",
    cover: "https://placehold.co/150x220/c0392b/FFF?text=Psychology",
    match: "85%",
    reason: "Đang là xu hướng trong tháng này"
  }
];

const newArrivals = [
  { id: 4, title: "Dune - Xứ Cát", author: "Frank Herbert", cover: "https://placehold.co/150x220/8e44ad/FFF?text=Dune" },
  { id: 5, title: "Sapiens", author: "Yuval Noah Harari", cover: "https://placehold.co/150x220/d35400/FFF?text=Sapiens" },
  { id: 6, title: "Mạng Máy Tính", author: "Kurose & Ross", cover: "https://placehold.co/150x220/2980b9/FFF?text=Network" },
  { id: 7, title: "Kinh Tế Vĩ Mô", author: "N. Gregory Mankiw", cover: "https://placehold.co/150x220/f39c12/FFF?text=Economy" },
];

export default function ReaderHome() {
  const onSearch = (value: string) => console.log("Searching for:", value);

  return (
    <div style={{ padding: '0 10px' }}>
      {/* HEADER TÌM KIẾM */}
      <div style={{ textAlign: 'center', marginBottom: 40, marginTop: 20 }}>
        <Title level={2}>Khám phá không gian tri thức</Title>
        <Text type="secondary" style={{ fontSize: 16 }}>
          Tìm kiếm sách, tạp chí, tài nguyên số hoặc hỏi trợ lý AI ngay!
        </Text>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
          <Search
            placeholder="Nhập tên sách, tác giả, hoặc chủ đề bạn quan tâm..."
            allowClear
            enterButton="Tìm kiếm"
            size="large"
            onSearch={onSearch}
            style={{ maxWidth: 600 }}
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
          />
        </div>
        <div style={{ marginTop: 15 }}>
          <Text strong style={{ marginRight: 8 }}>Từ khóa hot:</Text>
          <Tag color="blue">Công nghệ thông tin</Tag>
          <Tag color="cyan">Trí tuệ nhân tạo</Tag>
          <Tag color="geekblue">Tiểu thuyết</Tag>
          <Tag color="purple">Kỹ năng mềm</Tag>
        </div>
      </div>

      {/* KHU VỰC AI GỢI Ý */}
      <div style={{ marginBottom: 40, background: '#f0f5ff', padding: '20px 24px', borderRadius: 12, border: '1px solid #adc6ff' }}>
        <Title level={4} style={{ color: '#1d39c4', marginTop: 0 }}>
          <ThunderboltOutlined style={{ marginRight: 8, color: '#faad14' }} />
          AI Gợi ý riêng cho bạn
        </Title>
        <Row gutter={[24, 24]}>
          {aiSuggestedBooks.map(book => (
            <Col xs={24} sm={12} md={8} key={book.id}>
              <Badge.Ribbon text={`Độ phù hợp: ${book.match}`} color="volcano">
                <Card hoverable bodyStyle={{ padding: 16 }}>
                  <Row gutter={16}>
                    <Col span={10}>
                      <img alt={book.title} src={book.cover} style={{ width: '100%', borderRadius: 6 }} />
                    </Col>
                    <Col span={14} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <Title level={5} style={{ margin: 0, fontSize: 16 }}>{book.title}</Title>
                        <Text type="secondary" style={{ fontSize: 13 }}>{book.author}</Text>
                        <div style={{ marginTop: 8 }}>
                          <Text style={{ fontSize: 12, color: '#52c41a' }}>
                            <StarOutlined /> {book.reason}
                          </Text>
                        </div>
                      </div>
                      <Button type="primary" size="small" style={{ marginTop: 10 }}>Đăng ký mượn</Button>
                    </Col>
                  </Row>
                </Card>
              </Badge.Ribbon>
            </Col>
          ))}
        </Row>
      </div>

      {/* SÁCH MỚI LÊN KỆ */}
      <div style={{ marginBottom: 40 }}>
        <Title level={4}>
          <FireOutlined style={{ marginRight: 8, color: '#cf1322' }} />
          Sách / Tài nguyên số mới cập nhật
        </Title>
        <Row gutter={[24, 24]}>
          {newArrivals.map(book => (
            <Col xs={12} sm={8} md={6} lg={6} key={book.id}>
              <Card
                hoverable
                cover={<img alt={book.title} src={book.cover} style={{ height: 250, objectFit: 'cover' }} />}
                actions={[
                  <Button type="text" icon={<BookOutlined />} key="details">Chi tiết</Button>,
                  <Button type="link" key="borrow">Mượn sách</Button>
                ]}
              >
                <Meta title={book.title} description={book.author} />
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
}