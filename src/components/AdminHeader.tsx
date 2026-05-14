import React from 'react';
import { Layout, Input, Button, Avatar, Dropdown, Menu, Badge } from 'antd';
import { 
  SearchOutlined, 
  BellOutlined, 
  SettingOutlined, 
  UserOutlined, 
  CrownOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Header } = Layout;

const AdminHeader: React.FC<{ title?: string }> = ({ title = "Hệ thống Quản trị" }) => {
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
        <CrownOutlined style={{ fontSize: 24, marginRight: 12, color: '#f5222d' }} />
        <span style={{ fontWeight: 700, fontSize: 20 }}>{title}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
        <Input 
          placeholder="Tìm tài khoản, logs..." 
          prefix={<SearchOutlined />} 
          style={{ width: 250, borderRadius: 8, backgroundColor: '#f5f5f5', border: 'none' }} 
        />
        
        {/* ĐÃ SỬA: Đổi từ dot sang count={9} và chỉnh offset sát chuông */}
        <Badge count={9} size="small" offset={[-8, 8]}>
          <Button 
            type="text" 
            icon={<BellOutlined style={{ fontSize: 20, color: '#000' }} />} 
            style={{ width: 40, height: 40, borderRadius: '50%' }} 
          />
        </Badge>

        <Button type="text" icon={<SettingOutlined style={{ fontSize: 20 }} />} />
        
        <Dropdown 
          overlay={
            <Menu>
              
                <Menu.Item key="1" onClick={() => {
                  localStorage.setItem('role', 'admin'); // Ép role admin để test
                  navigate('/change-password');
                }}>
                Đổi mật khẩu
              </Menu.Item>
              <Menu.Divider />
              <Menu.Item key="2" danger onClick={() => { localStorage.clear(); navigate('/login'); }}>Đăng xuất</Menu.Item>
            </Menu>
          } 
          trigger={["click"]}
        >
          <Avatar size={40} icon={<UserOutlined />} style={{ cursor: 'pointer', backgroundColor: '#f5222d' }} />
        </Dropdown>
      </div>
    </Header>
  );
};

export default AdminHeader;