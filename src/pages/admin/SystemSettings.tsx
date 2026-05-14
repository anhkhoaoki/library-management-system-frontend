import React, { useState } from 'react';
import { Card, Form, Input, Button, Switch, Select, InputNumber, Divider, message, Space, Tabs } from 'antd';
import { SettingOutlined, SaveOutlined, ReloadOutlined, DatabaseOutlined, MailOutlined, LockOutlined } from '@ant-design/icons';

const { TabPane } = Tabs;

const SystemSettings: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSave = async (values: any) => {
    setLoading(true);
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Saving settings:', values);
      message.success('Cài đặt đã được lưu thành công!');
    } catch (error) {
      message.error('Có lỗi xảy ra khi lưu cài đặt!');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    form.resetFields();
    message.info('Đã khôi phục cài đặt mặc định');
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Cài đặt hệ thống</h2>
        <p style={{ color: '#888', marginTop: 5 }}>Quản lý cấu hình và tùy chọn của hệ thống thư viện.</p>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSave}
        initialValues={{
          libraryName: 'Thư viện Đại học Công nghệ',
          maxBorrowDays: 14,
          maxBooksPerUser: 5,
          lateFeePerDay: 5000,
          emailNotifications: true,
          autoBackup: true,
          maintenanceMode: false,
          language: 'vi',
          timezone: 'Asia/Ho_Chi_Minh'
        }}
      >
        <Tabs defaultActiveKey="general" type="card">
          {/* Tab Cài đặt chung */}
          <TabPane
            tab={<><SettingOutlined />Cài đặt chung</>}
            key="general"
          >
            <Card bordered={false} style={{ borderRadius: 12 }}>
              <Form.Item
                name="libraryName"
                label="Tên thư viện"
                rules={[{ required: true, message: 'Vui lòng nhập tên thư viện!' }]}
              >
                <Input placeholder="Nhập tên thư viện" />
              </Form.Item>

              <Form.Item
                name="language"
                label="Ngôn ngữ mặc định"
              >
                <Select>
                  <Select.Option value="vi">Tiếng Việt</Select.Option>
                  <Select.Option value="en">English</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="timezone"
                label="Múi giờ"
              >
                <Select>
                  <Select.Option value="Asia/Ho_Chi_Minh">Asia/Ho_Chi_Minh (GMT+7)</Select.Option>
                  <Select.Option value="Asia/Bangkok">Asia/Bangkok (GMT+7)</Select.Option>
                  <Select.Option value="UTC">UTC</Select.Option>
                </Select>
              </Form.Item>

              <Divider />

              <Form.Item
                name="maintenanceMode"
                label="Chế độ bảo trì"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              <p style={{ color: '#888', fontSize: 12, marginTop: -8 }}>
                Khi bật chế độ bảo trì, hệ thống sẽ tạm ngừng phục vụ người dùng thông thường
              </p>
            </Card>
          </TabPane>

          {/* Tab Quy tắc mượn trả */}
          <TabPane
            tab={<><DatabaseOutlined />Quy tắc mượn trả</>}
            key="borrowing"
          >
            <Card bordered={false} style={{ borderRadius: 12 }}>
              <Form.Item
                name="maxBorrowDays"
                label="Số ngày mượn tối đa"
                rules={[{ required: true, message: 'Vui lòng nhập số ngày!' }]}
              >
                <InputNumber min={1} max={365} style={{ width: '100%' }} />
              </Form.Item>

              <Form.Item
                name="maxBooksPerUser"
                label="Số sách mượn tối đa mỗi người"
                rules={[{ required: true, message: 'Vui lòng nhập số lượng!' }]}
              >
                <InputNumber min={1} max={50} style={{ width: '100%' }} />
              </Form.Item>

              <Form.Item
                name="lateFeePerDay"
                label="Phí phạt quá hạn (VNĐ/ngày)"
                rules={[{ required: true, message: 'Vui lòng nhập phí phạt!' }]}
              >
                <InputNumber min={0} style={{ width: '100%' }} formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')} />
              </Form.Item>

              <Form.Item
                name="gracePeriod"
                label="Thời gian ân hạn (ngày)"
              >
                <InputNumber min={0} max={7} style={{ width: '100%' }} />
              </Form.Item>
            </Card>
          </TabPane>

          {/* Tab Thông báo */}
          <TabPane
            tab={<><MailOutlined />Thông báo</>}
            key="notifications"
          >
            <Card bordered={false} style={{ borderRadius: 12 }}>
              <Form.Item
                name="emailNotifications"
                label="Bật thông báo email"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Form.Item
                name="smtpServer"
                label="SMTP Server"
              >
                <Input placeholder="smtp.gmail.com" />
              </Form.Item>

              <Form.Item
                name="smtpPort"
                label="SMTP Port"
              >
                <InputNumber min={1} max={65535} style={{ width: '100%' }} />
              </Form.Item>

              <Form.Item
                name="adminEmail"
                label="Email quản trị viên"
                rules={[{ type: 'email', message: 'Email không hợp lệ!' }]}
              >
                <Input placeholder="admin@library.edu.vn" />
              </Form.Item>
            </Card>
          </TabPane>

          {/* Tab Bảo mật */}
          <TabPane
            tab={<><LockOutlined />Bảo mật</>}
            key="security"
          >
            <Card bordered={false} style={{ borderRadius: 12 }}>
              <Form.Item
                name="sessionTimeout"
                label="Thời gian phiên làm việc (phút)"
              >
                <InputNumber min={5} max={480} style={{ width: '100%' }} />
              </Form.Item>

              <Form.Item
                name="passwordMinLength"
                label="Độ dài mật khẩu tối thiểu"
              >
                <InputNumber min={6} max={32} style={{ width: '100%' }} />
              </Form.Item>

              <Form.Item
                name="twoFactorAuth"
                label="Bật xác thực 2 yếu tố"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Form.Item
                name="autoBackup"
                label="Tự động sao lưu dữ liệu"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Form.Item
                name="backupFrequency"
                label="Tần suất sao lưu"
              >
                <Select>
                  <Select.Option value="daily">Hàng ngày</Select.Option>
                  <Select.Option value="weekly">Hàng tuần</Select.Option>
                  <Select.Option value="monthly">Hàng tháng</Select.Option>
                </Select>
              </Form.Item>
            </Card>
          </TabPane>
        </Tabs>

        {/* Nút hành động */}
        <Card bordered={false} style={{ borderRadius: 12, marginTop: 16 }}>
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              icon={<SaveOutlined />}
              loading={loading}
              style={{ borderRadius: 8, height: 40 }}
            >
              Lưu cài đặt
            </Button>
            <Button
              icon={<ReloadOutlined />}
              onClick={handleReset}
              style={{ borderRadius: 8, height: 40 }}
            >
              Khôi phục mặc định
            </Button>
          </Space>
        </Card>
      </Form>
    </div>
  );
};

export default SystemSettings;