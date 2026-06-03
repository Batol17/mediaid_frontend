import { Card, Badge } from "react-bootstrap";
import "./OrderListCard.css";
import userImg from "../../assets/logo.png";

export default function OrderListCard({ order }) {
  const statusMap = {
    new: {
      label: "جديد",
      class: "orders-status-new",
    },
    processing: {
      label: "قيد التنفيذ",
      class: "orders-status-processing",
    },
    ready: {
      label: "جاهز",
      class: "orders-status-ready",
    },
    completed: {
      label: "مكتمل",
      class: "orders-status-completed",
    },
  };

  const status = statusMap[order.status] || statusMap.new;

  return (
    <Card className="orders-list-card">
  <Card.Body className="orders-list-body">

    <div className="orders-item">
      <span className="orders-list-id">
        #{order.id}
      </span>
    </div>

    <div className="orders-item">
      <span className="orders-list-time">
        منذ {order.createdAt}
      </span>
    </div>

    <div className="orders-item">
      <Badge className={`orders-status ${status.class}`}>
        <span className="dot" />
        <span style={{marginRight:'3px'}}>{status.label}</span>
      </Badge>
    </div>

    <div className="orders-item orders-user">
      <img src={userImg} alt={order.customer} />
      <p className="orders-name">{order.customer}</p>
    </div>

    <div className="orders-item orders-meds">
      {order.medicines?.length || 0} دواء
    </div>

    <div className="orders-item orders-payment">
      {order.paymentMethod || "COD"}
    </div>

    {order.status === "new" && (
  <div className="order-item-btn2">
    <div className="orders-item">
      <button className="btn-accept">✓ قبول</button>
    </div>

    <div className="orders-item">
      <button className="btn-reject">✕ رفض</button>
    </div>
  </div>
)}

{order.status === "processing" && (
  <div className="orders-item">
    <button className="btn-done">
    📦 تم التنفيذ
    </button>
  </div>
)}

{order.status === "ready" && (
  <div className="orders-item">
    <button className="btn-delivered">
    🚚 تم التسليم
    </button>
  </div>
)}

{order.status === "completed" && (
  <div className="orders-item">
    <button className="btn-completed">
      ✓ مكتمل
    </button>
  </div>
)}

  </Card.Body>
</Card>
  );
}