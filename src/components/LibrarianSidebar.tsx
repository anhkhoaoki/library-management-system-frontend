import { Menu, Layout, Button } from 'antd';
import { 
  HomeOutlined, 
  BookOutlined, 
  SwapOutlined, 
  UsergroupAddOutlined, 
  SolutionOutlined,
  RobotOutlined,
  LogoutOutlined,
  InboxOutlined,
  CloudUploadOutlined,
  MoneyCollectOutlined,
  UserOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Sider } = Layout;

export default function LibrarianSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const currentKey = location.pathname.split('/')[2] || 'home';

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
        <SolutionOutlined style={{ marginRight: 8 }} />
        LIBRARIAN 
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[currentKey]}
        onClick={({ key }) => navigate(`/librarian/${key}`)}
        items={[
          { key: 'home', icon: <HomeOutlined />, label: 'Bảng điều khiển' },
          { key: 'manage-books', icon: <BookOutlined />, label: 'Quản lý Tài nguyên' },
          { key: 'digital-resources', icon: <CloudUploadOutlined />, label: 'Quản lý Tài nguyên số' },
          { key: 'inventory', icon: <InboxOutlined />, label: 'Quản lý Kho & Bảo quản' },
          { key: 'manage-loans', icon: <SwapOutlined />, label: 'Quản lý Mượn/Trả' },
          { key: 'fines', icon: <MoneyCollectOutlined />, label: 'Quản lý Phí & Phạt' },
          { key: 'manage-readers', icon: <UsergroupAddOutlined />, label: 'Quản lý Bạn đọc' },
          { key: 'ai-tools', icon: <RobotOutlined />, label: 'Công cụ AI Hỗ trợ' },
          { key: 'profile', icon: <UserOutlined />, label: 'Hồ sơ' },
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