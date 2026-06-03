import { Container, Row, Col } from "react-bootstrap"
import { useState } from "react"

import OrderCard from "../../components/OrderCard/OrderCard"
import OrderListCard from "../../components/OrderListCard/OrderListCard"
import TitleHeader from "../../components/titleHeader/TitleHeader"

import iconR from '../../assets/icons/Group1.svg'
import iconRH from '../../assets/icons/Group1H.svg'
import iconL from '../../assets/icons/Group2.svg'
import iconLH from '../../assets/icons/Group2H.svg'
import icon from '../../assets/icons/order.svg'

import "./Orders.css"
import OrderDashboard from './OrderDashboard';

export default function Orders() {
  return (
   <OrderDashboard/>
  )
}