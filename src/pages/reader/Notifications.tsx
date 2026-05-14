import React, { useState } from 'react';
import { Card, List, Button, Space, Tag, Typography, Avatar, Badge, Modal, Divider, message } from 'antd';
import {
  BellOutlined,
  BookOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  InfoCircleOutlined,
  DeleteOutlined,
  SettingOutlined
} from '@ant-design/icons';

const { Title, Text, Paragraph } = Typography;

interface NotificationItem {
  id: string;
  type: 'due_soon' | 'overdue' | 'book_available' | 'new_arrival' | 'system' | 'reminder';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  actionRequired?: boolean;
  bookInfo?: {
    title: string;
    author: string;
    cover: string;
  };
}

const mockNotifications: NotificationItem[] = [
  {
    id: '1',
    type: 'due_soon',
    title: 'Sách sắp đến hạn trả',
    message: 'Cuốn sách "Clean Code" của bạn sẽ đến hạn trả trong 2 ngày nữa.',
    timestamp: '2024-01-15 10:30',
    isRead: false,
    priority: 'high',
    actionRequired: true,
    bookInfo: {
      title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
      author: 'Robert C. Martin',
      cover: 'https://placehold.co/80x120/3498db/FFF?text=Clean+Code'
    }
  },
  {
    id: '2',
    type: 'book_available',
    title: 'Sách bạn đặt trước đã có sẵn',
    message: 'Cuốn sách "Sapiens" mà bạn đã đặt trước hiện đã có sẵn để mượn.',
    timestamp: '2024-01-14 16:45',
    isRead: false,
    priority: 'medium',
    actionRequired: true,
    bookInfo: {
      title: 'Sapiens: Lược sử loài người',
      author: 'Yuval Noah Harari',
      cover: 'https://placehold.co/80x120/e74c3c/FFF?text=Sapiens'
    }
  },
  {
    id: '3',
    type: 'overdue',
    title: 'Sách quá hạn trả',
    message: 'Cuốn sách "Dune - Xứ cát" đã quá hạn trả 3 ngày. Vui lòng trả sách và nộp phí phạt.',
    timestamp: '2024-01-13 09:15',
    isRead: true,
    priority: 'high',
    actionRequired: true,
    bookInfo: {
      title: 'Dune - Xứ cát',
      author: 'Frank Herbert',
      cover: 'https://placehold.co/80x120/9b59b6/FFF?text=Dune'
    }
  },
  {
    id: '4',
    type: 'new_arrival',
    title: 'Sách mới cập nhật',
    message: 'Thư viện vừa nhận thêm 5 cuốn sách về Công nghệ thông tin. Khám phá ngay!',
    timestamp: '2024-01-12 14:20',
    isRead: true,
    priority: 'low',
    actionRequired: false
  },
  {
    id: '5',
    type: 'system',
    title: 'Cập nhật hệ thống',
    message: 'Hệ thống thư viện sẽ bảo trì định kỳ vào đêm nay (22:00 - 02:00).',
    timestamp: '2024-01-11 11:00',
    isRead: true,
    priority: 'medium',
    actionRequired: false
  },
  {
    id: '6',
    type: 'reminder',
    title: 'Nhắc nhở gia hạn thẻ',
    message: 'Thẻ thư viện của bạn sẽ hết hạn trong 30 ngày nữa. Vui lòng gia hạn để tiếp tục sử dụng dịch vụ.',
    timestamp: '2024-01-10 08:30',
    isRead: false,
    priority: 'medium',
    actionRequired: true
  }
];

const Notifications: React.FC = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [selectedNotification, setSelectedNotification] = useState<NotificationItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(notif =>
      notif.id === id ? { ...notif, isRead: true } : notif
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, isRead: true })));
    message.success('Đã đánh dấu tất cả thông báo là đã đọc');
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
    message.success('Đã xóa thông báo');
  };

  const handleViewDetails = (notification: NotificationItem) => {
    setSelectedNotification(notification);
    setIsModalOpen(true);
    if (!notification.isRead) {
      handleMarkAsRead(notification.id);
    }
  };

  const handleAction = (notification: NotificationItem) => {
    switch (notification.type) {
      case 'due_soon':
        message.info('Chuyển đến trang gia hạn sách...');
        break;
      case 'overdue':
        message.info('Chuyển đến trang trả sách...');
        break;
      case 'book_available':
        message.info('Chuyển đến trang mượn sách...');
        break;
      case 'reminder':
        message.info('Chuyển đến trang gia hạn thẻ...');
        break;
      default:
        message.info('Thực hiện hành động...');
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'due_soon':
        return <ClockCircleOutlined style={{ color: '#faad14' }} />;
      case 'overdue':
        return <ExclamationCircleOutlined style={{ color: '#f5222d' }} />;
      case 'book_available':
        return <BookOutlined style={{ color: '#52c41a' }} />;
      case 'new_arrival':
        return <BookOutlined style={{ color: '#1890ff' }} />;
      case 'system':
        return <InfoCircleOutlined style={{ color: '#722ed1' }} />;
      case 'reminder':
        return <BellOutlined style={{ color: '#faad14' }} />;
      default:
        return <BellOutlined />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'blue';
      default: return 'default';
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>
            <BellOutlined style={{ marginRight: 8 }} />
            Thông báo
          </h2>
          <p style={{ color: '#888', marginTop: 5 }}>Các thông báo và cập nhật từ thư viện.</p>
        </div>
        <Space>
          <Button
            icon={<CheckCircleOutlined />}
            onClick={handleMarkAllAsRead}
            disabled={unreadCount === 0}
          >
            Đánh dấu tất cả đã đọc
          </Button>
          <Button icon={<SettingOutlined />}>
            Cài đặt thông báo
          </Button>
        </Space>
      </div>

      {/* Thống kê thông báo */}
      <Card bordered={false} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Space size="large">
          <div>
            <Text strong style={{ fontSize: 16 }}>{unreadCount}</Text>
            <br />
            <Text type="secondary">Chưa đọc</Text>
          </div>
          <div>
            <Text strong style={{ fontSize: 16 }}>{notifications.length}</Text>
            <br />
            <Text type="secondary">Tổng số</Text>
          </div>
          <div>
            <Text strong style={{ fontSize: 16 }}>
              {notifications.filter(n => n.priority === 'high' && !n.isRead).length}
            </Text>
            <br />
            <Text type="secondary">Ưu tiên cao</Text>
          </div>
          <div>
            <Text strong style={{ fontSize: 16 }}>
              {notifications.filter(n => n.actionRequired).length}
            </Text>
            <br />
            <Text type="secondary">Cần hành động</Text>
          </div>
        </Space>
      </Card>

      {/* Danh sách thông báo */}
      <Card bordered={false} style={{ borderRadius: 12 }}>
        <List
          dataSource={notifications}
          renderItem={(item) => (
            <List.Item
              style={{
                padding: '16px 0',
                borderBottom: '1px solid #f0f0f0',
                backgroundColor: item.isRead ? 'transparent' : '#f6ffed'
              }}
              actions={[
                item.actionRequired && (
                  <Button
                    type="primary"
                    size="small"
                    onClick={() => handleAction(item)}
                  >
                    Hành động
                  </Button>
                ),
                !item.isRead && (
                  <Button
                    size="small"
                    onClick={() => handleMarkAsRead(item.id)}
                  >
                    Đánh dấu đã đọc
                  </Button>
                ),
                <Button
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDeleteNotification(item.id)}
                >
                  Xóa
                </Button>
              ].filter(Boolean)}
            >
              <List.Item.Meta
                avatar={
                  <Badge dot={!item.isRead} color="green">
                    <Avatar
                      icon={getNotificationIcon(item.type)}
                      style={{
                        backgroundColor: item.isRead ? '#f5f5f5' : '#fff',
                        border: item.isRead ? 'none' : '2px solid #b7eb8f'
                      }}
                    />
                  </Badge>
                }
                title={
                  <Space>
                    <Text strong={!item.isRead} style={{ fontSize: 16 }}>
                      {item.title}
                    </Text>
                    <Tag color={getPriorityColor(item.priority)} size="small">
                      {item.priority === 'high' ? 'Cao' : item.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                    </Tag>
                    {item.actionRequired && (
                      <Tag color="orange" size="small">Cần hành động</Tag>
                    )}
                  </Space>
                }
                description={
                  <div>
                    <Paragraph
                      ellipsis={{ rows: 2, expandable: true, symbol: 'Xem thêm' }}
                      style={{ margin: 0, marginBottom: 8 }}
                    >
                      {item.message}
                    </Paragraph>
                    <Space>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        <ClockCircleOutlined style={{ marginRight: 4 }} />
                        {item.timestamp}
                      </Text>
                      {item.bookInfo && (
                        <Button
                          type="link"
                          size="small"
                          style={{ padding: 0, fontSize: 12 }}
                          onClick={() => handleViewDetails(item)}
                        >
                          Xem chi tiết sách
                        </Button>
                      )}
                    </Space>
                  </div>
                }
              />
            </List.Item>
          )}
        />
      </Card>

      {/* Modal chi tiết thông báo */}
      <Modal
        title={
          <Space>
            {selectedNotification && getNotificationIcon(selectedNotification.type)}
            Chi tiết thông báo
          </Space>
        }
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          selectedNotification?.actionRequired && (
            <Button
              key="action"
              type="primary"
              onClick={() => selectedNotification && handleAction(selectedNotification)}
            >
              Thực hiện hành động
            </Button>
          ),
          <Button key="close" onClick={() => setIsModalOpen(false)}>
            Đóng
          </Button>
        ].filter(Boolean)}
        width={600}
      >
        {selectedNotification && (
          <div>
            <div style={{ marginBottom: 16 }}>
              <Title level={4}>{selectedNotification.title}</Title>
              <Space style={{ marginBottom: 8 }}>
                <Tag color={getPriorityColor(selectedNotification.priority)}>
                  Ưu tiên: {selectedNotification.priority === 'high' ? 'Cao' :
                           selectedNotification.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                </Tag>
                {selectedNotification.actionRequired && (
                  <Tag color="orange">Cần hành động</Tag>
                )}
              </Space>
              <Text type="secondary">
                <ClockCircleOutlined style={{ marginRight: 4 }} />
                {selectedNotification.timestamp}
              </Text>
            </div>

            <Divider />

            <Paragraph style={{ fontSize: 16, marginBottom: 16 }}>
              {selectedNotification.message}
            </Paragraph>

            {selectedNotification.bookInfo && (
              <Card size="small" style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <img
                    src={selectedNotification.bookInfo.cover}
                    alt={selectedNotification.bookInfo.title}
                    style={{ width: 60, height: 80, objectFit: 'cover', borderRadius: 4, marginRight: 12 }}
                  />
                  <div>
                    <Text strong>{selectedNotification.bookInfo.title}</Text>
                    <br />
                    <Text type="secondary">{selectedNotification.bookInfo.author}</Text>
                  </div>
                </div>
              </Card>
            )}

            <Text type="secondary" style={{ fontSize: 12 }}>
              Loại thông báo: {
                selectedNotification.type === 'due_soon' ? 'Sắp đến hạn' :
                selectedNotification.type === 'overdue' ? 'Quá hạn' :
                selectedNotification.type === 'book_available' ? 'Sách có sẵn' :
                selectedNotification.type === 'new_arrival' ? 'Sách mới' :
                selectedNotification.type === 'system' ? 'Hệ thống' : 'Nhắc nhở'
              }
            </Text>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Notifications;