import React from 'react';
import { Layout, Input, Button, Avatar, Dropdown, Menu, Badge } from 'antd';
import { 
  SearchOutlined, 
  BellOutlined, 
  UserOutlined, 
  RobotOutlined, 
  MessageOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Header } = Layout;

const ReaderHeader: React.FC<{ title?: string }> = ({ title = "Thư viện AI" }) => {
  const navigate = useNavigate();

  return (
    <Header style={{ 
      padding: '0 16px', 
      backgroundColor: '#fff', 
      height: 70, 
      lineHeight: '70px', 
      borderBottom: '1px solid #f0f0f0', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'space-between', 
      position: 'sticky', 
      top: 0, 
      zIndex: 10 
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <RobotOutlined style={{ fontSize: 24, marginRight: 12, color: '#1890ff' }} />
        <span style={{ fontWeight: 700, fontSize: 20 }}>{title}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
        <Input 
          placeholder="Tìm sách, tác giả bằng AI..." 
          prefix={<SearchOutlined />} 
          style={{ width: 300, borderRadius: 8, backgroundColor: '#f9f9f9', border: '1px solid #e8e8e8' }} 
        />
        
       
            <Badge 
        count={3} 
        size="small" 
        offset={[-8, 8]} 
        >
        <Button 
            type="text" 
            icon={<BellOutlined style={{ fontSize: 20, color: '#000' }} />} 
            style={{ width: 40, height: 40, borderRadius: '50%' }}
        />
        </Badge>

        <Button 
          type="primary" 
          shape="round" 
          icon={<MessageOutlined />} 
          onClick={() => navigate('/reader/chatbot')}
        >
          Hỏi AI
        </Button>

        <Dropdown 
          overlay={
            <Menu>
              <Menu.Item key="1" onClick={() => navigate('/reader/profile')}>Trang cá nhân</Menu.Item>
              
              <Menu.Item key="2" onClick={() => {
                localStorage.setItem('role', 'reader'); // Ép role reader để test
                navigate('/change-password');
              }}>
                Đổi mật khẩu
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="3" danger onClick={() => { localStorage.clear(); navigate('/login'); }}>Đăng xuất</Menu.Item>
            </Menu>
          } 
          trigger={["click"]}
        >
          <Avatar size={40} icon={<UserOutlined />} style={{ cursor: 'pointer', backgroundColor: '#1890ff' }} />
        </Dropdown>
      </div>
    </Header>
  );
};

export default ReaderHeader;