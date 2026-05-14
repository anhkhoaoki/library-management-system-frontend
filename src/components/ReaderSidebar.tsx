import { Menu, Layout, Button } from 'antd';
import { 
  HomeOutlined, 
  ReadOutlined, 
  BulbOutlined, 
  MessageOutlined, 
  UserOutlined,
  LogoutOutlined, 
  BookOutlined,
  HeartOutlined,
  HistoryOutlined,
  BellOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

const { Sider } = Layout;

export default function ReaderSidebar() {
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
        <BookOutlined style={{ marginRight: 8 }} />
        READER
      </div>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[currentKey]}
        onClick={({ key }) => navigate(`/reader/${key}`)}
        items={[
          { key: 'home', icon: <HomeOutlined />, label: 'Khám phá sách' },
          { key: 'ai-suggest', icon: <BulbOutlined />, label: 'AI Gợi ý cho bạn' },
          { key: 'chatbot', icon: <MessageOutlined />, label: 'Hỏi đáp với Trợ lý AI' },
          { key: 'my-books', icon: <ReadOutlined />, label: 'Tủ sách của tôi' },
          { key: 'favorites', icon: <HeartOutlined />, label: 'Sách yêu thích' },
          { key: 'history', icon: <HistoryOutlined />, label: 'Lịch sử mượn' },
          { key: 'notifications', icon: <BellOutlined />, label: 'Thông báo' },
          { key: 'profile', icon: <UserOutlined />, label: 'Hồ sơ cá nhân' },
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