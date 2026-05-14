import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom'
import { Layout, message as antdMessage } from 'antd'
import ProtectedRoute from './components/ProtectedRoute';

// --- AUTH PAGES ---
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPasswordPage from './pages/ForgotPassword'
import VerifyCode from './pages/VerifyCode';
import ChangePassword from './pages/ChangePassword';
import ResetPassword from './pages/ResetPassword';

// --- SIDEBARS ---
import LibrarianSidebar from './components/LibrarianSidebar'
import ReaderSidebar from './components/ReaderSidebar'
import AdminSidebar from './components/AdminSidebar';

// --- HEADERS ---
import AdminHeader from './components/AdminHeader';
import LibrarianHeader from './components/LibrarianHeader';
import ReaderHeader from './components/ReaderHeader';

// --- PAGES ---
import LibrarianHome from "./pages/librarian/LibrarianHome";
import ManageBooks from "./pages/librarian/ManageBooks";
import ManageLoans from "./pages/librarian/ManageLoans";
import ManageReaders from "./pages/librarian/ManageReaders";
import DigitalResources from "./pages/librarian/DigitalResources";
import InventoryManagement from "./pages/librarian/InventoryManagement";
import FinesManagement from "./pages/librarian/FinesManagement";
import AITools from "./pages/librarian/AITools";
import LibrarianProfile from './pages/librarian/LibrarianProfile';
import ReaderHome from './pages/reader/ReaderHome' 
import ReaderProfile from './pages/reader/ReaderProfile'
import ChatbotAI from './pages/reader/ChatbotAI';
import AISuggestion from './pages/reader/AISuggestion';
import MyBooks from './pages/reader/MyBooks';
import Favorites from './pages/reader/Favorites';
import LoanHistory from './pages/reader/LoanHistory';
import Notifications from './pages/reader/Notifications';
import AdminOverview from "./pages/admin/Overview";
import ManageAccount from './pages/admin/ManageAccount';
import Statistics from './pages/admin/Statistics';
import AIDataManagement from './pages/admin/AIDataManagement';
import SystemLogs from './pages/admin/SystemLogs';
import SystemSettings from './pages/admin/SystemSettings';

const queryClient = new QueryClient()
const { Content } = Layout

// --- 1. ADMIN LAYOUT ---
const AdminLayout = () => (
  <Layout style={{ minHeight: "100vh" }}>
    <AdminSidebar />
    <Layout>
      <AdminHeader />
      <Content style={{ margin: "24px 16px 0", overflow: "initial", padding: 24, backgroundColor: '#fff', borderRadius: 8 }}>
        <Outlet />
      </Content>
    </Layout>
  </Layout>
);

// --- 2. LIBRARIAN LAYOUT ---
const LibrarianLayout = ({ messageApi }: { messageApi: any }) => (
  <Layout style={{ minHeight: "100vh" }}>
    <LibrarianSidebar />
    <Layout>
      <LibrarianHeader />
      <Content style={{ margin: "24px 16px 0", overflow: "initial", padding: 24, backgroundColor: '#fff', borderRadius: 8 }}>
        <Outlet />
      </Content>
    </Layout>
  </Layout>
);

// --- 3. READER LAYOUT ---
const ReaderLayout = ({ messageApi }: { messageApi: any }) => (
  <Layout style={{ minHeight: "100vh" }}>
    <ReaderSidebar />
    <Layout>
      <ReaderHeader />
      <Content style={{ margin: "24px 16px 0", overflow: "initial", padding: 24, backgroundColor: '#fff', borderRadius: 8 }}>
        <Outlet />
      </Content>
    </Layout>
  </Layout>
);

const ChangePasswordLayout = ({ messageApi }: { messageApi: any }) => {
  // 1. Lấy role và kiểm tra
  const rawRole = localStorage.getItem('role');
  
  // 2. NẾU KHÔNG CÓ ROLE (Trường hợp bấm Back sau khi Đăng xuất)
  // Phải kiểm tra ngay lập tức, nếu không có thì đá về Login, không cho chạy xuống dưới
  if (!rawRole) {
    return <Navigate to="/login" replace />;
  }

  const role = rawRole.toLowerCase();
  let Sidebar;
  let HeaderComp;

  // 3. Phân chia case cụ thể cho từng Role
  if (role === 'admin') {
    Sidebar = AdminSidebar;
    HeaderComp = <AdminHeader title="Đổi mật khẩu" />;
  } else if (role === 'reader') {
    Sidebar = ReaderSidebar;
    HeaderComp = <ReaderHeader title="Đổi mật khẩu" />;
  } else if (role === 'librarian') {
    Sidebar = LibrarianSidebar;
    HeaderComp = <LibrarianHeader title="Đổi mật khẩu" />;
  } else {
    // Nếu có role nhưng không khớp với 3 role trên (dữ liệu rác)
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sidebar />
      <Layout>
        {HeaderComp}
        <Content style={{ margin: '24px 16px 0', overflow: 'initial', padding: 24, backgroundColor: '#fff', borderRadius: 8 }}>
          <ChangePassword messageApi={messageApi} />
        </Content>
      </Layout>
    </Layout>
  );
};
function App() {
  const [messageApi, contextHolder] = antdMessage.useMessage();

  return (
    <QueryClientProvider client={queryClient}>
      {contextHolder}
      <BrowserRouter>
        <Routes>
          {/* --- CÁC ROUTE PUBLIC --- */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login messageApi={messageApi} />} />
          <Route path="/register" element={<Register messageApi={messageApi} />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage messageApi={messageApi} />} />
          <Route path="/verify-code" element={<VerifyCode messageApi={messageApi} />} />
          <Route path="/reset-password" element={<ResetPassword messageApi={messageApi} />} />
          
          <Route path="/change-password" element={<ProtectedRoute allowedRoles={["admin", "librarian", "reader"]} />}>
            <Route index element={<ChangePasswordLayout messageApi={messageApi} />} />
          </Route>
    
          
          {/* --- ADMIN ROUTES --- */}
          <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route element={<AdminLayout />}>
              <Route path="overview" element={<AdminOverview />} />
              <Route path="manage-account" element={<ManageAccount messageApi={messageApi} />} />
              <Route path="statistics" element={<Statistics />} />
              <Route path="ai-data" element={<AIDataManagement />} />
              <Route path="system-logs" element={<SystemLogs />} />
              <Route path="settings" element={<SystemSettings />} />
            </Route>
          </Route>

          {/* --- LIBRARIAN ROUTES --- */}
          <Route path="/librarian" element={<ProtectedRoute allowedRoles={["librarian"]} />}>
            <Route element={<LibrarianLayout messageApi={messageApi} />}>
              <Route path="home" element={<LibrarianHome />} />
              <Route path="manage-books" element={<ManageBooks />}/>
              <Route path="digital-resources" element={<DigitalResources />} />
              <Route path="inventory" element={<InventoryManagement />} />
              <Route path="manage-loans" element={<ManageLoans />} />
              <Route path="fines" element={<FinesManagement />} />
              <Route path="manage-readers" element={<ManageReaders />}/>
              <Route path="ai-tools" element={<AITools />} />
              <Route path="profile" element={<LibrarianProfile />} />
            </Route>
          </Route>

          {/* --- READER ROUTES --- */}
          <Route path="/reader" element={<ProtectedRoute allowedRoles={["reader"]} />}>
            <Route element={<ReaderLayout messageApi={messageApi} />}>
              <Route index element={<ReaderHome />} />
              <Route path="home" element={<ReaderHome />} />
              <Route path="ai-suggest" element={<AISuggestion />} />
              <Route path="chatbot" element={<ChatbotAI />} />
              <Route path="my-books" element={<MyBooks />} />
              <Route path="favorites" element={<Favorites />} />
              <Route path="history" element={<LoanHistory />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="profile" element={<ReaderProfile />} />
            </Route>
          </Route>
          
          <Route path="*" element={<Login messageApi={messageApi} />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App