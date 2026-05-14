import React, { useState, useRef, useEffect } from 'react';
import { Card, Input, Button, Avatar, Typography, Space, Tag, Spin } from 'antd';
import { 
  SendOutlined, 
  RobotOutlined, 
  UserOutlined, 
  BulbOutlined,
  ClearOutlined
} from '@ant-design/icons';

const { Title, Text } = Typography;

// --- Định nghĩa kiểu dữ liệu tin nhắn ---
interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export default function ChatbotAI() {
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Tin nhắn mặc định ban đầu
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: 'Xin chào! Tôi là Trợ lý AI của Thư viện. Bạn cần tôi tìm sách, tóm tắt tài liệu hay giải đáp quy định nào hôm nay?', 
      sender: 'bot' 
    }
  ]);

  // Cuộn xuống cuối mỗi khi có tin nhắn mới
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;

    // 1. Thêm tin nhắn của User
    const newUserMsg: Message = { id: Date.now(), text, sender: 'user' };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    // 2. Giả lập AI đang suy nghĩ và phản hồi (Sau này bạn nối API thật vào đây)
    setTimeout(() => {
      setIsTyping(false);
      const newBotMsg: Message = {
        id: Date.now() + 1,
        text: `Tôi đã hiểu yêu cầu "${text}" của bạn. Tính năng kết nối với mô hình AI đang được hoàn thiện. Tạm thời, tôi đề xuất bạn tìm kiếm ở mục "Khám phá sách" nhé!`,
        sender: 'bot'
      };
      setMessages(prev => [...prev, newBotMsg]);
    }, 1500);
  };

  // Các câu lệnh gợi ý (Prompt suggestions)
  const suggestedPrompts = [
    "Gợi ý cho tôi vài cuốn sách về Lập trình Web",
    "Thư viện mở cửa đến mấy giờ?",
    "Làm sao để gia hạn sách mượn?",
    "Tóm tắt cuốn 'Đắc Nhân Tâm'"
  ];

  const clearChat = () => {
    setMessages([messages[0]]);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', height: 'calc(100vh - 120px)' }}>
      <Card 
        style={{ width: '100%', maxWidth: 800, display: 'flex', flexDirection: 'column', borderRadius: 12 }}
        bodyStyle={{ display: 'flex', flexDirection: 'column', height: '100%', padding: 0 }}
        title={
          <Space>
            <Avatar style={{ backgroundColor: '#1890ff' }} icon={<RobotOutlined />} />
            <Text strong style={{ fontSize: 16 }}>Trợ lý AI Thư viện</Text>
          </Space>
        }
        extra={
          <Button type="text" danger icon={<ClearOutlined />} onClick={clearChat} title="Xóa lịch sử chat" />
        }
      >
        {/* KHU VỰC HIỂN THỊ TIN NHẮN */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', backgroundColor: '#f9f9f9' }}>
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              style={{ 
                display: 'flex', 
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                marginBottom: 16
              }}
            >
              {msg.sender === 'bot' && (
                <Avatar style={{ backgroundColor: '#1890ff', marginRight: 8, flexShrink: 0 }} icon={<RobotOutlined />} />
              )}
              
              <div style={{
                maxWidth: '70%',
                padding: '10px 16px',
                borderRadius: msg.sender === 'user' ? '16px 16px 0 16px' : '16px 16px 16px 0',
                backgroundColor: msg.sender === 'user' ? '#1890ff' : '#fff',
                color: msg.sender === 'user' ? '#fff' : '#000',
                boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                border: msg.sender === 'bot' ? '1px solid #e8e8e8' : 'none'
              }}>
                <Text style={{ color: 'inherit' }}>{msg.text}</Text>
              </div>

              {msg.sender === 'user' && (
                <Avatar style={{ backgroundColor: '#52c41a', marginLeft: 8, flexShrink: 0 }} icon={<UserOutlined />} />
              )}
            </div>
          ))}

          {/* Hiển thị trạng thái đang gõ */}
          {isTyping && (
            <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 16 }}>
              <Avatar style={{ backgroundColor: '#1890ff', marginRight: 8 }} icon={<RobotOutlined />} />
              <div style={{ padding: '10px 16px', borderRadius: '16px 16px 16px 0', backgroundColor: '#fff', border: '1px solid #e8e8e8' }}>
                <Spin size="small" /> <Text type="secondary" style={{ marginLeft: 8 }}>AI đang suy nghĩ...</Text>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* KHU VỰC GỢI Ý & NHẬP TIN NHẮN */}
        <div style={{ padding: '16px', borderTop: '1px solid #f0f0f0', backgroundColor: '#fff', borderRadius: '0 0 12px 12px' }}>
          <div style={{ marginBottom: 12, overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: 4 }}>
            <BulbOutlined style={{ color: '#faad14', marginRight: 8 }} />
            <Text type="secondary" style={{ fontSize: 13, marginRight: 8 }}>Gợi ý:</Text>
            {suggestedPrompts.map((prompt, index) => (
              <Tag 
                key={index} 
                color="blue" 
                style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 16 }}
                onClick={() => handleSend(prompt)}
              >
                {prompt}
              </Tag>
            ))}
          </div>

          <Space.Compact style={{ width: '100%' }}>
            <Input 
              size="large"
              placeholder="Nhập câu hỏi của bạn..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onPressEnter={() => handleSend()}
              style={{ borderRadius: '8px 0 0 8px' }}
            />
            <Button 
              type="primary" 
              size="large" 
              icon={<SendOutlined />} 
              onClick={() => handleSend()}
              style={{ borderRadius: '0 8px 8px 0' }}
            >
              Gửi
            </Button>
          </Space.Compact>
        </div>
      </Card>
    </div>
  );
}