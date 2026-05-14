import React, { useState } from 'react';
import { Card, Table, Button, Space, Tag, Input, Select, DatePicker, Badge } from 'antd';
import { SearchOutlined, DownloadOutlined, EyeOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
// SỬA LỖI 1: Thêm từ khóa type để Vite không báo lỗi export
import type { RangePickerProps } from 'antd/es/date-picker';

interface LogEntry {
  key: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'debug';
  user: string;
  action: string;
  details: string;
  ip: string;
}

const mockLogs: LogEntry[] = [
  {
    key: '1',
    timestamp: '2024-01-15 14:30:25',
    level: 'info',
    user: 'admin',
    action: 'LOGIN',
    details: 'Đăng nhập thành công từ IP 192.168.1.100',
    ip: '192.168.1.100'
  },
  {
    key: '2',
    timestamp: '2024-01-15 14:25:10',
    level: 'warning',
    user: 'librarian1',
    action: 'BOOK_RETURN_OVERDUE',
    details: 'Trả sách quá hạn - Mã sách: B001, Độc giả: RD001',
    ip: '192.168.1.101'
  },
  {
    key: '3',
    timestamp: '2024-01-15 14:20:45',
    level: 'error',
    user: 'system',
    action: 'DATABASE_ERROR',
    details: 'Lỗi kết nối database - Connection timeout',
    ip: '127.0.0.1'
  },
  {
    key: '4',
    timestamp: '2024-01-15 14:15:30',
    level: 'info',
    user: 'reader001',
    action: 'BOOK_BORROW',
    details: 'Mượn sách: Clean Code, Số lượng: 1',
    ip: '192.168.1.102'
  },
  {
    key: '5',
    timestamp: '2024-01-15 14:10:15',
    level: 'debug',
    user: 'admin',
    action: 'SYSTEM_BACKUP',
    details: 'Sao lưu dữ liệu hệ thống thành công',
    ip: '192.168.1.100'
  },
];

const SystemLogs: React.FC = () => {
  const [filteredLogs, setFilteredLogs] = useState(mockLogs);
  const [searchText, setSearchText] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');

  const columns: ColumnsType<LogEntry> = [
    {
      title: 'Thời gian',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: '180px',
      sorter: (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: 'Mức độ',
      dataIndex: 'level',
      key: 'level',
      width: '100px',
      render: (level: LogEntry['level']) => {
        // SỬA LỖI 2: Định nghĩa kiểu dữ liệu rõ ràng cho config object
        const levelConfig: Record<LogEntry['level'], { color: string; text: string }> = {
          info: { color: 'blue', text: 'Info' },
          warning: { color: 'orange', text: 'Warning' },
          error: { color: 'red', text: 'Error' },
          debug: { color: 'gray', text: 'Debug' }
        };
        
        const config = levelConfig[level];
        return <Tag color={config.color}>{config.text}</Tag>;
      },
      filters: [
        { text: 'Info', value: 'info' },
        { text: 'Warning', value: 'warning' },
        { text: 'Error', value: 'error' },
        { text: 'Debug', value: 'debug' },
      ],
      onFilter: (value, record) => record.level === value,
    },
    {
      title: 'Người dùng',
      dataIndex: 'user',
      key: 'user',
      width: '120px',
      render: (user) => <span style={{ fontWeight: 500 }}>{user}</span>
    },
    {
      title: 'Hành động',
      dataIndex: 'action',
      key: 'action',
      width: '150px',
      render: (action: string) => <Badge status="processing" text={action.replace(/_/g, ' ')} />
    },
    {
      title: 'Chi tiết',
      dataIndex: 'details',
      key: 'details',
      render: (details) => (
        <div style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {details}
        </div>
      )
    },
    {
      title: 'IP',
      dataIndex: 'ip',
      key: 'ip',
      width: '120px'
    },
    {
      title: 'Thao tác',
      key: 'operation',
      width: '120px',
      fixed: 'right',
      render: () => (
        <Button type="link" icon={<EyeOutlined />}>
          Chi tiết
        </Button>
      ),
    },
  ];

  const handleSearch = (value: string) => {
    setSearchText(value);
    filterLogs(value, levelFilter);
  };

  const handleLevelFilter = (value: string) => {
    setLevelFilter(value);
    filterLogs(searchText, value);
  };

  const filterLogs = (search: string, level: string) => {
    let filtered = [...mockLogs];

    if (search) {
      filtered = filtered.filter(log =>
        log.details.toLowerCase().includes(search.toLowerCase()) ||
        log.user.toLowerCase().includes(search.toLowerCase()) ||
        log.action.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (level !== 'all') {
      filtered = filtered.filter(log => log.level === level);
    }

    setFilteredLogs(filtered);
  };

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Nhật ký hệ thống</h2>
          <p style={{ color: '#888', marginTop: 5 }}>Theo dõi hoạt động và sự kiện của hệ thống.</p>
        </div>
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          style={{ borderRadius: 8 }}
        >
          Xuất báo cáo
        </Button>
      </div>

      <Card bordered={false} style={{ borderRadius: 12, marginBottom: 16 }} className="filter-card">
        <Space size="middle" wrap>
          <Input
            placeholder="Tìm kiếm nội dung..."
            prefix={<SearchOutlined />}
            style={{ width: 300 }}
            onChange={(e) => handleSearch(e.target.value)}
            allowClear
          />
          <Select
            defaultValue="all"
            style={{ width: 150 }}
            onChange={handleLevelFilter}
            options={[
              { value: 'all', label: 'Tất cả mức độ' },
              { value: 'info', label: 'Info' },
              { value: 'warning', label: 'Warning' },
              { value: 'error', label: 'Error' },
              { value: 'debug', label: 'Debug' },
            ]}
          />
          <DatePicker.RangePicker
            placeholder={['Từ ngày', 'Đến ngày']}
            style={{ width: 280 }}
          />
        </Space>
      </Card>

      <Card bordered={false} style={{ borderRadius: 12 }} styles={{ body: { padding: 0 } }}>
        <Table
          columns={columns}
          dataSource={filteredLogs}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Tổng cộng ${total} mục`
          }}
          scroll={{ x: 1200 }}
        />
      </Card>
    </div>
  );
};

export default SystemLogs;