import React, { useState } from 'react';

import { Card, Table, Button, Space, Tag, Input, Modal, Form, Select, Upload, Progress, message, Row, Col } from 'antd';
import { CloudUploadOutlined, DownloadOutlined, EyeOutlined, DeleteOutlined, FileTextOutlined, VideoCameraOutlined, AudioOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface DigitalResource {
  key: string;
  title: string;
  type: 'pdf' | 'video' | 'audio' | 'ebook';
  category: string;
  size: string;
  uploadDate: string;
  downloads: number;
  status: 'published' | 'draft' | 'archived';
}

const mockData: DigitalResource[] = [
  {
    key: '1',
    title: 'Hướng dẫn sử dụng thư viện điện tử',
    type: 'pdf',
    category: 'Hướng dẫn',
    size: '2.4 MB',
    uploadDate: '2024-01-10',
    downloads: 245,
    status: 'published'
  },
  {
    key: '2',
    title: 'Bài giảng Lập trình Web',
    type: 'video',
    category: 'Giáo dục',
    size: '156 MB',
    uploadDate: '2024-01-08',
    downloads: 89,
    status: 'published'
  },
  {
    key: '3',
    title: 'Sách nói: Đắc nhân tâm',
    type: 'audio',
    category: 'Sách nói',
    size: '89 MB',
    uploadDate: '2024-01-05',
    downloads: 156,
    status: 'published'
  },
  {
    key: '4',
    title: 'Ebook: Clean Code',
    type: 'ebook',
    category: 'CNTT',
    size: '5.2 MB',
    uploadDate: '2024-01-12',
    downloads: 67,
    status: 'draft'
  },
];

const DigitalResources: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [uploadProgress, setUploadProgress] = useState(0);

  const columns: ColumnsType<DigitalResource> = [
    {
      title: 'Tên tài nguyên',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <span style={{ fontWeight: 500 }}>{text}</span>
    },
    {
      title: 'Loại',
      dataIndex: 'type',
      key: 'type',
      render: (type: DigitalResource['type']) => {
        
        const typeConfig: Record<DigitalResource['type'], { icon: React.ReactNode; color: string; text: string }> = {
          pdf: { icon: <FileTextOutlined />, color: 'red', text: 'PDF' },
          video: { icon: <VideoCameraOutlined />, color: 'blue', text: 'Video' },
          audio: { icon: <AudioOutlined />, color: 'green', text: 'Audio' },
          ebook: { icon: <FileTextOutlined />, color: 'purple', text: 'E-book' }
        };
        const config = typeConfig[type];
        return (
          <Space>
            {config.icon}
            <Tag color={config.color}>{config.text}</Tag>
          </Space>
        );
      }
    },
    { title: 'Thể loại', dataIndex: 'category', key: 'category' },
    { title: 'Kích thước', dataIndex: 'size', key: 'size' },
    { title: 'Ngày tải lên', dataIndex: 'uploadDate', key: 'uploadDate' },
    { title: 'Lượt tải', dataIndex: 'downloads', key: 'downloads', align: 'center' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: DigitalResource['status']) => {
        
        const statusConfig: Record<DigitalResource['status'], { color: string; text: string }> = {
          published: { color: 'success', text: 'Đã xuất bản' },
          draft: { color: 'warning', text: 'Bản nháp' },
          archived: { color: 'default', text: 'Đã lưu trữ' }
        };
        const config = statusConfig[status];
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="text" icon={<EyeOutlined />} style={{ color: '#1890ff' }}>
            Xem
          </Button>
          <Button type="text" icon={<DownloadOutlined />} style={{ color: '#52c41a' }}>
            Tải xuống
          </Button>
          <Button type="text" danger icon={<DeleteOutlined />}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  const handleUpload = (values: any) => {
    console.log('Upload resource:', values);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          message.success('Tải lên thành công!');
          setIsModalOpen(false);
          form.resetFields();
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div style={{ animation: 'fadeIn 0.5s' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>Quản lý tài nguyên số</h2>
          <p style={{ color: '#888', marginTop: 5 }}>Upload và quản lý tài liệu điện tử, video, audio và e-book.</p>
        </div>
        <Button
          type="primary"
          icon={<CloudUploadOutlined />}
          onClick={() => setIsModalOpen(true)}
          style={{ borderRadius: 8, height: 40 }}
        >
          Upload tài nguyên
        </Button>
      </div>

      
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <FileTextOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>24</div>
            <div style={{ color: '#888' }}>Tài nguyên</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <DownloadOutlined style={{ fontSize: 32, color: '#52c41a', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>1,247</div>
            <div style={{ color: '#888' }}>Lượt tải</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <CloudUploadOutlined style={{ fontSize: 32, color: '#faad14', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>2.4 GB</div>
            <div style={{ color: '#888' }}>Tổng dung lượng</div>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: 12, textAlign: 'center' }}>
            <EyeOutlined style={{ fontSize: 32, color: '#f5222d', marginBottom: 8 }} />
            <div style={{ fontSize: 24, fontWeight: 600 }}>89%</div>
            <div style={{ color: '#888' }}>Đang hoạt động</div>
          </Card>
        </Col>
      </Row>

      <Card bordered={false} style={{ borderRadius: 12, marginBottom: 16 }}>
        <Space size="middle" wrap>
          <Input
            placeholder="Tìm kiếm tài nguyên..."
            style={{ width: 300 }}
            allowClear
          />
          <Select 
            placeholder="Loại tài nguyên" 
            style={{ width: 150 }}
            options={[
              { value: 'all', label: 'Tất cả' },
              { value: 'pdf', label: 'PDF' },
              { value: 'video', label: 'Video' },
              { value: 'audio', label: 'Audio' },
              { value: 'ebook', label: 'E-book' },
            ]}
          />
          <Select 
            placeholder="Thể loại" 
            style={{ width: 150 }}
            options={[
              { value: 'all', label: 'Tất cả' },
              { value: 'education', label: 'Giáo dục' },
              { value: 'guide', label: 'Hướng dẫn' },
              { value: 'entertainment', label: 'Giải trí' },
            ]}
          />
        </Space>
      </Card>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Table columns={columns} dataSource={mockData} pagination={{ pageSize: 5 }} />
      </Card>

      <Modal
        title={<><CloudUploadOutlined style={{ marginRight: 8, color: '#1890ff' }} />Upload tài nguyên số</>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleUpload} style={{ marginTop: 20 }}>
          <Form.Item
            name="title"
            label="Tên tài nguyên"
            rules={[{ required: true, message: 'Vui lòng nhập tên tài nguyên!' }]}
          >
            <Input placeholder="Ví dụ: Bài giảng Lập trình Web" />
          </Form.Item>

          <Form.Item
            name="type"
            label="Loại tài nguyên"
            rules={[{ required: true, message: 'Vui lòng chọn loại!' }]}
          >
            <Select 
              placeholder="Chọn loại tài nguyên"
              options={[
                { value: 'pdf', label: 'PDF Document' },
                { value: 'video', label: 'Video' },
                { value: 'audio', label: 'Audio' },
                { value: 'ebook', label: 'E-book' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="category"
            label="Thể loại"
            rules={[{ required: true, message: 'Vui lòng chọn thể loại!' }]}
          >
            <Select 
              placeholder="Chọn thể loại"
              options={[
                { value: 'education', label: 'Giáo dục' },
                { value: 'guide', label: 'Hướng dẫn' },
                { value: 'entertainment', label: 'Giải trí' },
                { value: 'research', label: 'Nghiên cứu' },
                { value: 'fiction', label: 'Tiểu thuyết' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="file"
            label="Chọn file"
            rules={[{ required: true, message: 'Vui lòng chọn file!' }]}
          >
            <Upload
              accept=".pdf,.mp4,.mp3,.epub,.mobi"
              beforeUpload={() => false}
              maxCount={1}
            >
              <Button icon={<CloudUploadOutlined />}>Chọn file để upload</Button>
            </Upload>
          </Form.Item>

          <Form.Item name="description" label="Mô tả">
            <Input.TextArea rows={3} placeholder="Mô tả về nội dung tài nguyên..." />
          </Form.Item>

          {uploadProgress > 0 && (
            <Form.Item>
              <Progress percent={uploadProgress} status={uploadProgress === 100 ? 'success' : 'active'} />
            </Form.Item>
          )}

          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit" loading={uploadProgress > 0 && uploadProgress < 100}>
                Upload
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DigitalResources;