import { Menu, Layout, Button } from 'antd';
import { 
  TeamOutlined, 
  HomeOutlined, 
  LogoutOutlined, 
  CrownOutlined,
  SettingOutlined,
  BarChartOutlined,
  DatabaseOutlined,
  HistoryOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Sider } = Layout;

export default function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentKey = location.pathname.split('/')[2] || 'overview';

  return (
    <Sider width={260} theme="dark" style={{ height: '100vh', position: 'relative' }}>
     <div
        style={{
          color: "#fff",
          textAlign: "center",
          padding: "20px 0",
          fontSize: 18,
          fontWeight: 600,
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <CrownOutlined style={{ marginRight: 8 }} />
        ADMIN 
      </div>
      
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[currentKey]}
        onClick={({ key }) => navigate(`/admin/${key}`)}
        items={[
          { key: 'overview', icon: <HomeOutlined />, label: 'Tổng quan hệ thống' },
          { key: 'manage-account', icon: <TeamOutlined />, label: 'Quản lý người dùng' },
          { key: 'statistics', icon: <BarChartOutlined />, label: 'Thống kê & Báo cáo' },
          { key: 'ai-data', icon: <DatabaseOutlined />, label: 'Quản lý dữ liệu AI' },
          { key: 'system-logs', icon: <HistoryOutlined />, label: 'Nhật ký hệ thống' },
          { key: 'settings', icon: <SettingOutlined />, label: 'Cài đặt hệ thống' },
        ]}
      />
      
      <div style={{ position: 'absolute', bottom: '20px', width: '100%', padding: '0 24px' }}>
        <Button
          type="primary"
          danger
          icon={<LogoutOutlined />}
          style={{ width: '100%' }}
          onClick={() => {
            localStorage.clear();
            navigate('/login');
          }}
        >
          Đăng xuất
        </Button>
      </div>
    </Sider>
  );
}