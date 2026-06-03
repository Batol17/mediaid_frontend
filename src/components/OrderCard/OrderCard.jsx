import { Card, Badge, Button } from "react-bootstrap"
import "./OrderCard.css"

import userImg from "../../assets/images/user.png"
import presImg from "../../assets/images/wsf.jpg"

export default function OrderCard({ order }) {

  const statusMap = {
    new: {
      label: "جديد",
      className: "orders-status-new",
    },

    processing: {
      label: "قيد التنفيذ",
      className: "orders-status-processing",
    },

    ready: {
      label: "جاهز",
      className: "orders-status-ready",
    },

    completed: {
      label: "مكتمل",
      className: "orders-status-completed",
    },
  }

  const status = statusMap[order.status]

  return (
    <Card className="orders-card">

      <Card.Body>

        {/* HEADER */}
        <div className="orders-card-header">

          <Badge
            className={`orders-status ${status.className}`}
          >
            <span className="dot"></span>

            {status.label}
          </Badge>

          <h3 className="order-card-title">
            #{order.id} | {order.createdAt}
          </h3>
        </div>

        <hr />

        {/* USER */}
        <div className="orders-user">

          <img
            src={userImg}
            alt=""
          />

          <h5>{order.customer}</h5>
        </div>

        {/* DETAILS */}
        <div className="orders-details">

          <p>
            <strong>العميل :</strong>

            {order.customer}
          </p>

          <p>
            <strong>الأدوية :</strong>
          </p>

          <ul>

            {order.medicines.map((m, i) => (

              <li key={i}>
                {m.name} x{m.qty}
              </li>
            ))}
          </ul>
        </div>

        {/* prescription + payment */}
        <div className="orders-middle">

          <img
            src={presImg}
            alt=""
            className="orders-prescription"
          />

          <span className="orders-card-payment">
            {order.paymentMethod}
          </span>
        </div>

        {/* ACTIONS */}
        <div className="orders-card-actions">

          {order.status === "new" && (
            <>
              <Button className="orders-btn-reject">
                ✕ رفض
              </Button>

              <Button className="orders-btn-accept">
                ✓ قبول
              </Button>
            </>
          )}

          {order.status === "processing" && (
            <Button className="orders-btn-done">
              تم التنفيذ
            </Button>
          )}

          {order.status === "ready" && (
            <Button className="orders-btn-deliver">
              تم التسليم
            </Button>
          )}

          {order.status === "completed" && (
            <Button className="orders-btn-completed">
              مكتمل
            </Button>
          )}
        </div>

      </Card.Body>
    </Card>
  )
}