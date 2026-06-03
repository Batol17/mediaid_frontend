import { useState } from "react"
import { Container, Row, Col, Nav } from "react-bootstrap"
import {
  ClipboardCheck,
  GridFill,
  ViewList,
} from "react-bootstrap-icons"
import OrderListCard from "../../components/OrderListCard/OrderListCard"
import OrderCard from "../../components/OrderCard/OrderCard"

const statusTabs = [
  { label: "الكل", count: 6 },
  { label: "جديد", count: 2 },
  { label: "قيد التنفيذ", count: 2 },
  { label: "جاهز", count: 1 },
  { label: "مكتمل", count: 1 },
]

const sampleOrders = [
  { id: "ORD-55", status: "new", statusLabel: "جديد", customer: "فادي_66", medicines: [{ name: "بنادول", qty: 3 }, { name: "أوميبرازول", qty: 1 }], paymentMethod: "COD", createdAt: "منذ 5 دقائق" },
  { id: "ORD-56", status: "new", statusLabel: "جديد", customer: "سارة_22", medicines: [{ name: "بنادول", qty: 3 }, { name: "أوميبرازول", qty: 1 }], paymentMethod: "COD", createdAt: "منذ 8 دقائق" },
  { id: "ORD-57", status: "processing", statusLabel: "قيد التنفيذ", customer: "أحمد_44", medicines: [{ name: "بنادول", qty: 3 }], paymentMethod: "COD", createdAt: "منذ 10 دقائق" },
  { id: "ORD-58", status: "processing", statusLabel: "قيد التنفيذ", customer: "نورة_11", medicines: [{ name: "أوميبرازول", qty: 1 }], paymentMethod: "COD", createdAt: "منذ 15 دقيقة" },
  { id: "ORD-59", status: "ready", statusLabel: "جاهز", customer: "خالد_77", medicines: [{ name: "بنادول", qty: 3 }, { name: "أوميبرازول", qty: 1 }], paymentMethod: "COD", createdAt: "منذ 30 دقيقة" },
  { id: "ORD-60", status: "completed", statusLabel: "مكتمل", customer: "ليلى_99", medicines: [{ name: "بنادول", qty: 3 }, { name: "أوميبرازول", qty: 1 }], paymentMethod: "COD", createdAt: "منذ ساعة" },
]

export default function OrderDashboard() {
  const [activeTab, setActiveTab] = useState(0)
  const [viewMode, setViewMode] = useState("list")
  return (
    <div style={{  minHeight: "100%", fontFamily: "'Cairo', sans-serif" }}>
      <Container fluid className="py-4 px-4">
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div className="d-flex align-items-center gap-2">
            <ClipboardCheck size={26} color="#0d5db8" />
            <h1 className="fw-bold mb-0" style={{ color: "#0d5db8", fontSize: 22 }}>إدارة الطلبات</h1>
          </div>
          <div className="d-flex align-items-center gap-1 bg-white border rounded-3 p-1" style={{ borderColor: "#d9d9d9" }}>
            <button onClick={() => setViewMode("list")} className="btn btn-sm border-0 d-flex align-items-center justify-content-center rounded-2" style={{ width: 34, height: 34, backgroundColor: viewMode === "list" ? "#e9ecef" : "transparent", color: viewMode === "list" ? "#212529" : "#adb5bd" }}><ViewList size={18} /></button>
            <button onClick={() => setViewMode("grid")} className="btn btn-sm border-0 d-flex align-items-center justify-content-center rounded-2" style={{ width: 34, height: 34, backgroundColor: viewMode === "grid" ? "#e9ecef" : "transparent", color: viewMode === "grid" ? "#212529" : "#adb5bd" }}><GridFill size={16} /></button>
          </div>
        </div>
        <Nav variant="underline" className="gap-0 mb-4 pb-0" activeKey={String(activeTab)} style={{ borderBottom: "1px solid #d9d9d9" }}>
          {statusTabs.map((tab, i) => (
            <Nav.Item key={i}>
              <Nav.Link eventKey={String(i)} onClick={() => setActiveTab(i)} className="px-3 py-2 fw-medium" style={{ color: i === activeTab ? "#0d5db8" : "#6B7280", fontSize: 14, borderBottom: i === activeTab ? "3px solid #0d5db8" : "3px solid transparent", paddingBottom: 8 }}>{tab.label} ({tab.count})</Nav.Link>
            </Nav.Item>
          ))}
        </Nav>
        {viewMode === "grid" ? (
          <Row className="g-3">{sampleOrders.map((order) => <Col key={order.id} xs={12} md={6} lg={4}><OrderCard order={order} /></Col>)}</Row>
        ) : (
          <div>{sampleOrders.map((order) => <OrderListCard key={order.id} order={order} />)}</div>
        )}
      </Container>
    </div>
  )
}
