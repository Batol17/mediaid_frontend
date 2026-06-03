import React, { useState } from 'react';
import { Container, Row, Col, Form, InputGroup, ListGroup, Card, Button } from 'react-bootstrap';
import { 
  Search, 
  ChatLeftText, 
  BellSlash, 
  Paperclip, 
  Mic, 
  ArrowRight 
} from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import user from '../../assets/images/user.png'
// Mock Data for Chats Directory
const initialChats = [
  { id: 1, user: 'فادي_66', time: 'منذ 5 دقائق', msg: 'هل طلبي جاهز؟', active: true },
  { id: 2, user: 'فادي_66', time: 'منذ 10 دقائق', msg: 'هل طلبي جاهز؟', active: false },
  { id: 3, user: 'فادي_66', time: 'منذ 20 دقيقة', msg: 'شكراً', active: false },
  { id: 4, user: 'فادي_66', time: 'منذ 20 دقيقة', msg: 'شكراً', active: false },
  { id: 5, user: 'فادي_66', time: 'منذ 20 دقيقة', msg: 'شكراً', active: false },
];

// Mock Data for the Chat Conversation Threads
const chatMessages = [
  { id: 1, text: 'صباح الخير دكتور', time: '10:00 AM', sender: 'user' },
  { id: 2, text: 'أريد علبتين دواء سيتامول', time: '10:00 AM', sender: 'user' },
  { id: 3, text: 'أهلاً صباح النور\nتم تسجيل طلبك\nشكراً لتعاملك معنا', time: '10:30 AM', sender: 'receiver' },
  { id: 4, text: 'هل طلبي جاهز؟', time: '01:30 PM', sender: 'user' },
];

// Mock Data for Related Orders
const relatedOrders = [
  { id: 'ORD-55', count: '1 دواء', status: 'قيد التنفيذ', type: 'COD', variant: 'warning' },
  { id: 'ORD-60', count: '2 دواء', status: 'تم التسليم', type: 'COD', variant: 'success' },
];

const Chats = () => {
  const [chats] = useState(initialChats);
  const [messages] = useState(chatMessages);

  return (
    <Container fluid className="vh-100 p-4" style={{ backgroundColor: '#fdfdfd', direction: 'rtl' }}>
      {/* Top Main Title Header */}
      <div className="d-flex align-items-center gap-2 mb-4 justify-content-end text-primary">
        <h3 className="m-0 fw-bold" style={{ color: '#0d47a1' }}>الدردشات</h3>
        <ChatLeftText size={28} style={{ color: '#0d47a1' }} />
      </div>

      <Row className="h-100 align-items-stretch" style={{ minHeight: '80vh' }}>
        
      
        {/* ================= 3. RIGHT PANEL: Chats Directory Index Panel ================= */}
        <Col md={4}>
          <Card className="h-100 rounded-3 shadow-sm border border-secondary border-opacity-25 overflow-hidden">
            <Card.Header className="bg-transparent border-bottom fw-bold text-secondary text-center py-3">
              المحادثات
            </Card.Header>
            
            <div className="overflow-auto" style={{ maxHeight: '72vh' }}>
              <ListGroup variant="flush">
                {chats.map((chat) => (
                  <ListGroup.Item 
                    key={chat.id} 
                    action 
                    className={`p-3 border-bottom d-flex align-items-start gap-3 transition ${chat.active ? 'bg-primary bg-opacity-10 border-start border-primary border-4' : ''}`}
                    style={{ cursor: 'pointer' }}
                  >
                    <img 
                      src={user}
                      alt="Directory Row" 
                      className="rounded-circle mt-1"
                      style={{ width: '40px', height: '40px' }}
                    />
                    <div className="w-100 text-end">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="fw-bold" style={{ color: '#333' }}>{chat.user}</span>
                        <small className="text-muted" style={{ fontSize: '11px' }}>| {chat.time}</small>
                      </div>
                      <p className="mb-0 text-muted small">{chat.msg}</p>
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </div>
          </Card>
        </Col>
        {/* ================= 2. MIDDLE PANEL: Chat Workspace Screen ================= */}
        <Col md={5} className="d-flex flex-column">
          <Card className="h-100 rounded-3 shadow-sm border border-secondary border-opacity-25 d-flex flex-column overflow-hidden">
            
            {/* Active Header Section */}
            <Card.Header className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center">
              <ArrowRight size={24} className="text-secondary style={{ cursor: 'pointer' }}" />
              <div className="d-flex align-items-center gap-2 text-end">
                <div>
                  <h6 className="m-0 fw-bold">فادي_66</h6>
                  <small className="text-muted" style={{ fontSize: '11px' }}>نشط منذ 10 دقائق</small>
                </div>
                <img 
                  src={user}
                  alt="Active Profile" 
                  className="rounded-circle"
                  style={{ width: '40px', height: '40px' }}
                />
              </div>
            </Card.Header>

            {/* Message Thread Body Box */}
            <Card.Body className="bg-white overflow-auto p-4 d-flex flex-column gap-3" style={{ maxHeight: '55vh' }}>
              
              {/* Internal Mini Search Filter */}
              <div className="d-flex justify-content-start mb-2">
                <InputGroup className="bg-light rounded-3 border px-2 py-1" style={{ maxWidth: '200px' }}>
                  <Form.Control
                    placeholder="البحث عن"
                    className="border-0 bg-transparent text-end shadow-none p-0 small"
                  />
                  <InputGroup.Text className="bg-transparent border-0 text-muted p-1">
                    <Search size={14} />
                  </InputGroup.Text>
                </InputGroup>
              </div>

              {/* Message Streams mapping */}
              {messages.map((msg) => {
                const isUser = msg.sender === 'user';
                return (
                  <div key={msg.id} className="w-100">
                    {/* Timestamp Center Divider */}
                    <div className="text-center my-1">
                      <small className="text-muted opacity-70" style={{ fontSize: '11px' }}>{msg.time}</small>
                    </div>
                    
                    {/* Content Speech Bubble */}
                    <div className={`d-flex ${isUser ? 'justify-content-start' : 'justify-content-end'}`}>
                      <div 
                        className={`p-3 rounded-3 shadow-sm text-white text-end max-w-75 style-chat-bubble`}
                        style={{ 
                          backgroundColor: isUser ? '#0066cc' : '#6c757d', 
                          borderRadius: isUser ? '15px 15px 0px 15px' : '15px 15px 15px 0px',
                          whiteSpace: 'pre-line',
                          fontSize: '14px'
                        }}
                      >
                        {msg.text}
                      </div>
                    </div>
                  </div>
                );
              })}
            </Card.Body>

            {/* Bottom Message Input Bar Panel */}
            <Card.Footer className="bg-white border-top p-2">
              <InputGroup className="align-items-center">
                <Button variant="link" className="p-1 text-secondary mx-1 shadow-none">
                  <Paperclip size={22} />
                </Button>
                <Form.Control
                  placeholder="اكتب رسالتك هنا"
                  className="border-0 text-end shadow-none"
                  style={{ direction: 'rtl', backgroundColor: '#transparent' }}
                />
                <Button variant="link" className="p-1 text-secondary mx-1 shadow-none">
                  <Mic size={22} />
                </Button>
              </InputGroup>
            </Card.Footer>

          </Card>
        </Col>

         {/* ================= 1. LEFT PANEL: Customer & Order Info ================= */}
         <Col md={3}>
          <Card className="h-100 rounded-3 shadow-sm border border-secondary border-opacity-25 text-center p-3">
            <Card.Text className="fw-bold text-secondary text-end border-bottom pb-2">معلومات العميل والطلب</Card.Text>
            
            {/* User Profile Section */}
            <div className="position-relative my-3 mx-auto" style={{ width: '110px' }}>
              <img 
                src={user}
                alt="Profile" 
                className="rounded-circle border border-2 border-light shadow-sm"
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
              />
              <span className="position-absolute top-0 start-0 bg-light p-1 rounded-circle shadow-sm border">
                <BellSlash size={16} className="text-primary" />
              </span>
            </div>
            <h5 className="fw-bold mb-3">فادي_66</h5>
            <Button size="sm" className="rounded-pill px-4 mb-4" style={{ backgroundColor: '#0066cc', border: 'none' }}>
              عرض الحساب
            </Button>

            {/* Related Orders Section */}
            <div className="text-end mt-2 w-100">
              <h6 className="fw-bold text-secondary mb-2">الطلبات المرتبطة</h6>
              <InputGroup className="bg-light rounded-3 border mb-3 px-2 py-1">
                <Form.Control
                  placeholder="البحث عن"
                  className="border-0 bg-transparent text-end shadow-none p-0 small"
                />
                <InputGroup.Text className="bg-transparent border-0 text-muted p-1">
                  <Search size={14} />
                </InputGroup.Text>
              </InputGroup>

              <ListGroup variant="flush" className="border rounded-3 overflow-hidden">
                {relatedOrders.map((order) => (
                  <ListGroup.Item 
                    key={order.id} 
                    className={`p-2 d-flex justify-content-between align-items-center text-secondary small ${order.id === 'ORD-55' ? 'bg-primary bg-opacity-10' : ''}`}
                  >
                    <span>{order.type}</span>
                    <div>
                      <span className={`text-${order.variant} fw-bold`}>| {order.status} |</span>
                      <span> {order.count} </span>
                      <span className="fw-bold text-dark">#{order.id}</span>
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </div>
          </Card>
        </Col>

      </Row>
    </Container>
  );
};

export default Chats;