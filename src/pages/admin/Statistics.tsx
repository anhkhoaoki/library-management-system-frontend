import React from 'react';
import { Card, Row, Col, Statistic, Progress, Table, Tag } from 'antd';
import { BookOutlined, UserOutlined, DollarOutlined, BarChartOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface StatisticData {
  key: string;
  month: string;
  booksBorrowed: number;
  newReaders: number;
  revenue: number;
  growth: number;
}

const mockData: StatisticData[] = [
  { key: '1', month: 'Tháng 1', booksBorrowed: 1250, newReaders: 45, revenue: 2500000, growth: 12.5 },
  { key: '2', month: 'Tháng 2', booksBorrowed: 1380, newReaders: 52, revenue: 2760000, growth: 15.2 },
  { key: '3', month: 'Tháng 3', booksBorrowed: 1420, newReaders: 38, revenue: 2840000, growth: 8.7 },
  { key: '4', month: 'Tháng 4', booksBorrowed: 1560, newReaders: 61, revenue: 3120000, growth: 18.3 },
  { key: '5', month: 'Tháng 5', booksBorrowed: 1680, newReaders: 49, revenue: 3360000, growth: 14.1 },
  { key: '6', month: 'Tháng 6', booksBorrowed: 1520, newReaders: 43, revenue: 3040000, growth: -9.5 },
];

const columns: ColumnsType<StatisticData> = [
  { title: 'Tháng', dataIndex: 'month', key: 'month' },
  { title: 'Sách đã mượn', dataIndex: 'booksBorrowed', key: 'booksBorrowed', align: 'center' },
  { title: 'Độc giả mới', dataIndex: 'newReaders', key: 'newReaders', align: 'center' },
  { title: 'Doanh thu (VNĐ)', dataIndex: 'revenue', key: 'revenue', align: 'right', render: (value) => value.toLocaleString() },
  {
    title: 'Tăng trưởng',
    dataIndex: 'growth',
    key: 'growth',
    align: 'center',
    render: (growth) => (
      <Tag color={growth > 0 ? 'success' : 'error'}>
        {growth > 0 ? '+' : ''}{growth}%
      </Tag>
    )
  },
];

const Statistics: React.FC = () => {
  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Thống kê & Báo cáo</h2>
        <p style={{ color: '#888', marginTop: 5 }}>Tổng quan hoạt động thư viện và xu hướng phát triển.</p>
      </div>

      {/* Thống kê tổng quan */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Tổng số sách"
              value={15420}
              prefix={<BookOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
            <div style={{ marginTop: 8 }}>
              <Progress percent={85} showInfo={false} strokeColor="#1890ff" />
              <span style={{ fontSize: 12, color: '#888' }}>85% khả dụng</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Độc giả đăng ký"
              value={2847}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <div style={{ marginTop: 8 }}>
              <Progress percent={92} showInfo={false} strokeColor="#52c41a" />
              <span style={{ fontSize: 12, color: '#888' }}>92% đang hoạt động</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Sách đang mượn"
              value={1247}
              prefix={<BarChartOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
            <div style={{ marginTop: 8 }}>
              <Progress percent={68} showInfo={false} strokeColor="#faad14" />
              <span style={{ fontSize: 12, color: '#888' }}>68% công suất</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic
              title="Doanh thu tháng"
              value={3360000}
              prefix={<DollarOutlined />}
              suffix="VNĐ"
              valueStyle={{ color: '#f5222d' }}
            />
            <div style={{ marginTop: 8 }}>
              <Progress percent={78} showInfo={false} strokeColor="#f5222d" />
              <span style={{ fontSize: 12, color: '#888' }}>78% mục tiêu</span>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Bảng thống kê theo tháng */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <h3 style={{ marginBottom: 16, fontSize: 18 }}>Thống kê theo tháng</h3>
        <Table
          columns={columns}
          dataSource={mockData}
          pagination={{ pageSize: 6 }}
          summary={(pageData) => {
            const totalBorrowed = pageData.reduce((sum, item) => sum + item.booksBorrowed, 0);
            const totalReaders = pageData.reduce((sum, item) => sum + item.newReaders, 0);
            const totalRevenue = pageData.reduce((sum, item) => sum + item.revenue, 0);
            const avgGrowth = pageData.reduce((sum, item) => sum + item.growth, 0) / pageData.length;

            return (
              <Table.Summary.Row style={{ backgroundColor: '#fafafa', fontWeight: 'bold' }}>
                <Table.Summary.Cell index={0}>Tổng cộng</Table.Summary.Cell>
                <Table.Summary.Cell index={1} align="center">{totalBorrowed}</Table.Summary.Cell>
                <Table.Summary.Cell index={2} align="center">{totalReaders}</Table.Summary.Cell>
                <Table.Summary.Cell index={3} align="right">{totalRevenue.toLocaleString()}</Table.Summary.Cell>
                <Table.Summary.Cell index={4} align="center">
                  <Tag color={avgGrowth > 0 ? 'success' : 'error'}>
                    {avgGrowth > 0 ? '+' : ''}{avgGrowth.toFixed(1)}%
                  </Tag>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            );
          }}
        />
      </Card>
    </div>
  );
};

export default Statistics;