import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Input, Select, DatePicker, Typography, Statistic, Row, Col } from 'antd';
import { HistoryOutlined, SearchOutlined, FilterOutlined, DownloadOutlined, EyeOutlined, BookOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

interface LoanRecord {
  key: string;
  bookId: string;
  bookTitle: string;
  author: string;
  borrowDate: string;
  dueDate: string;
  returnDate: string;
  status: 'returned' | 'overdue_returned' | 'lost';
  fineAmount: number;
  category: string;
}

const mockData: LoanRecord[] = [
  {
    key: '1',
    bookId: 'B001',
    bookTitle: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    borrowDate: '2023-12-15',
    dueDate: '2023-12-29',
    returnDate: '2023-12-28',
    status: 'returned',
    fineAmount: 0,
    category: 'CNTT'
  },
  {
    key: '2',
    bookId: 'B002',
    bookTitle: 'Sapiens: Lược sử loài người',
    author: 'Yuval Noah Harari',
    borrowDate: '2023-12-01',
    dueDate: '2023-12-15',
    returnDate: '2023-12-18',
    status: 'overdue_returned',
    fineAmount: 15000,
    category: 'Lịch sử'
  },
  {
    key: '3',
    bookId: 'B003',
    bookTitle: 'Dune - Xứ cát',
    author: 'Frank Herbert',
    borrowDate: '2023-11-20',
    dueDate: '2023-12-04',
    returnDate: '2023-12-10',
    status: 'overdue_returned',
    fineAmount: 30000,
    category: 'Khoa học viễn tưởng'
  },
  {
    key: '4',
    bookId: 'B004',
    bookTitle: 'Design Patterns',
    author: 'Gang of Four',
    borrowDate: '2023-11-10',
    dueDate: '2023-11-24',
    returnDate: '2023-11-22',
    status: 'returned',
    fineAmount: 0,
    category: 'CNTT'
  },
  {
    key: '5',
    bookId: 'B005',
    bookTitle: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    borrowDate: '2023-10-28',
    dueDate: '2023-11-11',
    returnDate: '2023-11-15',
    status: 'overdue_returned',
    fineAmount: 20000,
    category: 'CNTT'
  },
  {
    key: '6',
    bookId: 'B006',
    bookTitle: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    borrowDate: '2023-10-15',
    dueDate: '2023-10-29',
    returnDate: '2023-10-25',
    status: 'returned',
    fineAmount: 0,
    category: 'Tâm lý học'
  },
  {
    key: '7',
    bookId: 'B007',
    bookTitle: 'The Design of Everyday Things',
    author: 'Don Norman',
    borrowDate: '2023-10-01',
    dueDate: '2023-10-15',
    returnDate: '2023-10-20',
    status: 'overdue_returned',
    fineAmount: 25000,
    category: 'Thiết kế'
  },
  {
    key: '8',
    bookId: 'B008',
    bookTitle: 'Code Complete',
    author: 'Steve McConnell',
    borrowDate: '2023-09-20',
    dueDate: '2023-10-04',
    returnDate: '', // Lost book
    status: 'lost',
    fineAmount: 150000,
    category: 'CNTT'
  }
];

const LoanHistory: React.FC = () => {
  const [filteredData, setFilteredData] = useState(mockData);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const columns: ColumnsType<LoanRecord> = [
    {
      title: 'Tên sách',
      dataIndex: 'bookTitle',
      key: 'bookTitle',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>,
      width: '25%'
    },
    {
      title: 'Tác giả',
      dataIndex: 'author',
      key: 'author',
      width: '15%'
    },
    {
      title: 'Thể loại',
      dataIndex: 'category',
      key: 'category',
      width: '10%',
      render: (category) => <Tag color="blue">{category}</Tag>
    },
    {
      title: 'Ngày mượn',
      dataIndex: 'borrowDate',
      key: 'borrowDate',
      width: '12%',
      sorter: (a, b) => new Date(a.borrowDate).getTime() - new Date(b.borrowDate).getTime(),
      defaultSortOrder: 'descend'
    },
    {
      title: 'Hạn trả',
      dataIndex: 'dueDate',
      key: 'dueDate',
      width: '12%'
    },
    {
      title: 'Ngày trả',
      dataIndex: 'returnDate',
      key: 'returnDate',
      width: '12%',
      render: (date) => date || <Text type="danger">Chưa trả</Text>
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      width: '15%',
      render: (status) => {
        const statusConfig = {
          returned: { color: 'success', text: 'Đã trả' },
          overdue_returned: { color: 'warning', text: 'Trả quá hạn' },
          lost: { color: 'error', text: 'Mất sách' }
        };
        return <Tag color={statusConfig[status].color}>{statusConfig[status].text}</Tag>;
      },
      filters: [
        { text: 'Đã trả', value: 'returned' },
        { text: 'Trả quá hạn', value: 'overdue_returned' },
        { text: 'Mất sách', value: 'lost' }
      ],
      onFilter: (value, record) => record.status === value
    },
    {
      title: 'Phí phạt',
      dataIndex: 'fineAmount',
      key: 'fineAmount',
      width: '12%',
      align: 'right',
      render: (amount) => (
        <span style={{ fontWeight: 600, color: amount > 0 ? '#f5222d' : '#52c41a' }}>
          {amount.toLocaleString()} VNĐ
        </span>
      ),
      sorter: (a, b) => a.fineAmount - b.fineAmount
    },
    {
      title: 'Hành động',
      key: 'action',
      width: '10%',
      render: () => (
        <Button type="text" icon={<EyeOutlined />} style={{ color: '#1890ff' }}>
          Chi tiết
        </Button>
      )
    }
  ];

  const handleSearch = (value: string) => {
    setSearchText(value);
    filterData(value, statusFilter, categoryFilter);
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);
    filterData(searchText, value, categoryFilter);
  };

  const handleCategoryFilter = (value: string) => {
    setCategoryFilter(value);
    filterData(searchText, statusFilter, value);
  };

  const filterData = (search: string, status: string, category: string) => {
    let filtered = mockData;

    if (search) {
      filtered = filtered.filter(record =>
        record.bookTitle.toLowerCase().includes(search.toLowerCase()) ||
        record.author.toLowerCase().includes(search.toLowerCase()) ||
        record.bookId.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status !== 'all') {
      filtered = filtered.filter(record => record.status === status);
    }

    if (category !== 'all') {
      filtered = filtered.filter(record => record.category === category);
    }

    setFilteredData(filtered);
  };

  const exportHistory = () => {
    // Mock export functionality
    console.log('Exporting loan history...');
  };

  // Tính toán thống kê
  const totalBooks = filteredData.length;
  const returnedBooks = filteredData.filter(item => item.status === 'returned').length;
  const overdueBooks = filteredData.filter(item => item.status === 'overdue_returned').length;
  const lostBooks = filteredData.filter(item => item.status === 'lost').length;
  const totalFines = filteredData.reduce((sum, item) => sum + item.fineAmount, 0);

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Lịch sử mượn</h2>
        <p style={{ color: '#888', marginTop: 5 }}>Xem lại tất cả các lần mượn sách của bạn.</p>
      </div>

      {/* Thống kê tổng quan */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Tổng số lần mượn"
              value={totalBooks}
              prefix={<BookOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Đã trả đúng hạn"
              value={returnedBooks}
              prefix={<HistoryOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Trả quá hạn"
              value={overdueBooks}
              prefix={<HistoryOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Tổng phí phạt"
              value={totalFines}
              prefix={<HistoryOutlined />}
              suffix="VNĐ"
              valueStyle={{ color: '#f5222d' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Bộ lọc */}
      <Card bordered={false} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Space size="middle" wrap>
          <Input
            placeholder="Tìm kiếm theo tên sách, tác giả..."
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            onChange={(e) => handleSearch(e.target.value)}
            allowClear
          />
          <Select
            placeholder="Lọc theo trạng thái"
            style={{ width: 150 }}
            onChange={handleStatusFilter}
            defaultValue="all"
          >
            <Select.Option value="all">Tất cả</Select.Option>
            <Select.Option value="returned">Đã trả</Select.Option>
            <Select.Option value="overdue_returned">Trả quá hạn</Select.Option>
            <Select.Option value="lost">Mất sách</Select.Option>
          </Select>
          <Select
            placeholder="Lọc theo thể loại"
            style={{ width: 150 }}
            onChange={handleCategoryFilter}
            defaultValue="all"
          >
            <Select.Option value="all">Tất cả thể loại</Select.Option>
            <Select.Option value="CNTT">CNTT</Select.Option>
            <Select.Option value="Lịch sử">Lịch sử</Select.Option>
            <Select.Option value="Khoa học viễn tưởng">Khoa học viễn tưởng</Select.Option>
            <Select.Option value="Tâm lý học">Tâm lý học</Select.Option>
            <Select.Option value="Thiết kế">Thiết kế</Select.Option>
          </Select>
          <RangePicker
            placeholder={['Từ ngày', 'Đến ngày']}
            style={{ width: 250 }}
          />
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={exportHistory}
            style={{ borderRadius: 8 }}
          >
            Xuất báo cáo
          </Button>
        </Space>
      </Card>

      {/* Bảng lịch sử mượn */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Table
          columns={columns}
          dataSource={filteredData}
          pagination={{
            pageSize: 8,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} của ${total} mục`
          }}
          scroll={{ x: 1200 }}
          summary={(pageData) => {
            const pageTotalFines = pageData.reduce((sum, item) => sum + item.fineAmount, 0);
            const pageOverdue = pageData.filter(item => item.status === 'overdue_returned').length;
            const pageLost = pageData.filter(item => item.status === 'lost').length;

            return (
              <Table.Summary.Row style={{ backgroundColor: '#fafafa', fontWeight: 'bold' }}>
                <Table.Summary.Cell index={0} colSpan={7}>Tổng trang hiện tại</Table.Summary.Cell>
                <Table.Summary.Cell index={1} align="center">
                  <Space>
                    <Text>Quá hạn: {pageOverdue}</Text>
                    <Text>Mất: {pageLost}</Text>
                  </Space>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={2} align="right">
                  {pageTotalFines.toLocaleString()} VNĐ
                </Table.Summary.Cell>
                <Table.Summary.Cell index={3}></Table.Summary.Cell>
              </Table.Summary.Row>
            );
          }}
        />
      </Card>
    </div>
  );
};

export default LoanHistory;