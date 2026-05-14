import React from 'react';
import { Layout, Input, Button, Avatar, Dropdown, Menu, Badge } from 'antd';
import { 
  SearchOutlined, 
  BellOutlined, 
  UserOutlined, 
  BookOutlined, 
  MessageOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Header } = Layout;

const LibrarianHeader: React.FC<{ title?: string }> = ({ title = "Nghiệp vụ Thủ thư" }) => {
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
        <BookOutlined style={{ fontSize: 24, marginRight: 12, color: '#52c41a' }} />
        <span style={{ fontWeight: 700, fontSize: 20 }}>{title}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
        <Input 
          placeholder="Tìm nhanh mã sách, thẻ bạn đọc..." 
          prefix={<SearchOutlined />} 
          style={{ width: 300, borderRadius: 8, backgroundColor: '#f5f5f5', border: 'none' }} 
        />
        
        {/* Số 5 thông báo nằm sát chuông */}
        <Badge count={5} size="small" offset={[-8, 8]}>
          <Button type="text" icon={<BellOutlined style={{ fontSize: 20 }} />} style={{ width: 40, height: 40, borderRadius: '50%' }} />
        </Badge>

        <Button type="text" icon={<MessageOutlined style={{ fontSize: 20 }} />} />
        
        <Dropdown 
          overlay={
            <Menu>
              <Menu.Item key="1" onClick={() => navigate('/librarian/profile')}>Hồ sơ</Menu.Item>
              
              <Menu.Item key="2" onClick={() => {
                localStorage.setItem('role', 'librarian'); // Ép role librarian để test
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
          <Avatar size={40} icon={<UserOutlined />} style={{ cursor: 'pointer', backgroundColor: '#52c41a' }} />
        </Dropdown>
      </div>
    </Header>
  );
};

export default LibrarianHeader;