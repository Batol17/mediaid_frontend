import React, { useState } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import facebookIcon from "../../../assets/icons/facebook.svg";
import instagramIcon from "../../../assets/icons/instagram.svg";
import twitterIcon from "../../../assets/icons/twitter.svg";
import chromeIcon from "../../../assets/icons/website.svg";
import uploadIcon from "../../../assets/icons/upload.svg";

import { useCreatePharmacyMutation } from "../../../redux/features/pharmacy/pharmacyApi";
import { useUploadFileMutation } from "../../../redux/features/upload/uploadfile";

import "./DataPharmacy.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const DAYS_ARABIC = {
  Sunday: "الأحد",
  Monday: "الإثنين",
  Tuesday: "الثلاثاء",
  Wednesday: "الأربعاء",
  Thursday: "الخميس",
  Friday: "الجمعة",
  Saturday: "السبت",
};

const TABS = ["الوصف", "الصور *", "روابط"];

/* ───── Sub-components ───── */

const LocationMarker = ({ formData, setFormData, setShowMap }) => {
  useMapEvents({
    async click(e) {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;
      let cityName = "تم تحديد الموقع";

      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
        );
        const result = await response.json();
        cityName =
          result.address.city ||
          result.address.town ||
          result.address.village ||
          result.address.state ||
          "تم تحديد الموقع";
      } catch (error) {
        console.log(error);
      }

      setFormData((prev) => ({
        ...prev,
        location: { latitude: lat, longitude: lng, city: cityName },
      }));
      setShowMap(false);
    },
  });

  return formData.location.latitude ? (
    <Marker position={[formData.location.latitude, formData.location.longitude]} />
  ) : null;
};

/* ───── Main Component ───── */

const DataPharmacy = () => {
  const navigate = useNavigate();
  const [pharmacyInfo, { isLoading }] = useCreatePharmacyMutation();
  const [uploadFile] = useUploadFileMutation();

  const [activeTab, setActiveTab] = useState("الوصف");
  const [showHours, setShowHours] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    location: { latitude: "", longitude: "", city: "" },
    openingHours: { morningFrom: "", morningTo: "", eveningFrom: "", eveningTo: "" },
    workingDays: [],
    description: "",
    services: [],
    hasDelivery: false,
    facebook: "",
    instagram: "",
    twitter: "",
    website: "",
    imageUrl: null,
  });

  /* ───── Handlers ───── */

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    if (["morningFrom", "morningTo", "eveningFrom", "eveningTo"].includes(name)) {
      setFormData((prev) => ({
        ...prev,
        openingHours: { ...prev.openingHours, [name]: value },
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const res = await uploadFile(file).unwrap();
      setFormData((prev) => ({ ...prev, imageUrl: res?.data?.data?.url }));
    } catch (err) {
      console.log(err);
    }
  };

  const toggleArrayItem = (field, item) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter((i) => i !== item)
        : [...prev[field], item],
    }));
  };

  const handleWorkingDays = (day) => toggleArrayItem("workingDays", day);
  const handleServices = (service) => toggleArrayItem("services", service);

  const handleLocationClick = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          location: {
            ...prev.location,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
        }));
        setShowMap(true);
      },
      () => setShowMap(true)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.imageUrl) {
      alert("يرجى رفع صورة");
      return;
    }

    try {
      const { name, address, phone, location, openingHours, workingDays, imageUrl, description, services, hasDelivery, facebook, instagram, twitter, website } = formData;

      const data = {
        name, address, phone,
        location: { longitude: Number(location.longitude), latitude: Number(location.latitude) },
        openingHours, workingDays, imageUrl, description, services, hasDelivery,
        facebook, instagram, twitter, website,
      };

      await pharmacyInfo(data).unwrap();
      alert("تم الحفظ بنجاح ✅");
      navigate("/success-verification");
    } catch (error) {
      console.log(error);
      alert("حدث خطأ ❌");
    }
  };

  return (
    <>
      <div className="data-pharmacy-page-wrapper">
        <p className="sub-title">
          لقد تم تأكيد حسابك بنجاح
          <br />
          قم بتعبئة المعلومات التالية عن صيدليتك
          لإكمال ملف صيدليتك الخاصة
        </p>
      </div>

      <Form className="pharmacy-form" onSubmit={handleSubmit}>
        <Row className="form-sections-row g-3 mx-0">

          {/* ============ RIGHT COL: INFO ============ */}
          <Col lg={6}>
            <div className="form-box-container">
              <div className="d-flex gap-3 form-row-group">
                <div className="flex-fill">
                  <div className="input-field-group">
                    <label>الاسم <span className="star">*</span></label>
                    <input name="name" className="pharmacy-input-field" onChange={handleChange} />
                  </div>
                </div>
                <div className="flex-fill">
                  <div className="input-field-group">
                    <label>رقم الهاتف <span className="star">*</span></label>
                    <input name="phone" className="pharmacy-input-field" onChange={handleChange} />
                  </div>
                </div>
              </div>

              <div className="input-field-group">
                <label>العنوان <span className="star">*</span></label>
                <input name="address" className="pharmacy-input-field" onChange={handleChange} />
              </div>

              <div className="input-field-group">
                <label>الموقع <span className="star">*</span></label>
                <input readOnly className="pharmacy-input-field location-field" value={formData.location.city || "اضغط لتحديد الموقع"} onClick={handleLocationClick} />
              </div>

              {/* WORKING DAYS */}
              <div className="input-field-group">
                <label>أيام الدوام</label>
                <div className="checkboxes-container">
                  {Object.entries(DAYS_ARABIC).map(([en, ar]) => (
                    <label key={en} className="custom-checkbox-item">
                      <input type="checkbox" checked={formData.workingDays.includes(en)} onChange={() => handleWorkingDays(en)} />
                      <span>{ar}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* WORKING HOURS */}
              <div className="input-field-group" style={{ alignItems: "flex-start" }}>
                <label>ساعات الدوام <span className="star">*</span></label>
                <div style={{ flex: 1 }}>
                  <div className={`working-hours-select-box ${showHours ? "open" : ""}`} onClick={() => setShowHours(!showHours)}>
                    <div className="select-text-content">
                      <div>من {formData.openingHours.morningFrom || "00:00"} إلى {formData.openingHours.morningTo || "00:00"} صباحاً</div>
                      <div>من {formData.openingHours.eveningFrom || "00:00"} إلى {formData.openingHours.eveningTo || "00:00"} مساءً</div>
                    </div>
                    <span className={`down-arrow-icon ${showHours ? "rotated" : ""}`}>▼</span>
                  </div>
                  <div className={`working-hours-collapsible ${showHours ? "show" : ""}`}>
                    <div className="working-hours-inputs-grid">
                      <div className="hour-row">
                        <input type="time" name="morningFrom" className="hour-input-field" onChange={handleChange} />
                        <span className="hour-label">الافتتاح صباحاً</span>
                      </div>
                      <div className="hour-row">
                        <input type="time" name="morningTo" className="hour-input-field" onChange={handleChange} />
                        <span className="hour-label">الإغلاق صباحاً</span>
                      </div>
                      <div className="hour-row">
                        <input type="time" name="eveningFrom" className="hour-input-field" onChange={handleChange} />
                        <span className="hour-label">الافتتاح مساءً</span>
                      </div>
                      <div className="hour-row">
                        <input type="time" name="eveningTo" className="hour-input-field" onChange={handleChange} />
                        <span className="hour-label">الإغلاق مساءً</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SERVICES + DELIVERY */}
              <div className="d-flex gap-3 form-row-group">
                <div className="flex-fill">
                  <div className="input-field-group">
                    <label>الخدمات</label>
                    <div className="checkboxes-container">
                      {["Delivery", "Consultation"].map((s) => (
                        <label key={s} className="custom-checkbox-item">
                          <input type="checkbox" checked={formData.services.includes(s)} onChange={() => handleServices(s)} />
                          <span>{s}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex-fill">
                  <div className="input-field-group">
                    <label>التوصيل</label>
                    <label className="custom-checkbox-item single-check">
                      <input type="checkbox" name="hasDelivery" checked={formData.hasDelivery} onChange={handleChange} />
                      <span>يوجد خدمة توصيل</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </Col>

          {/* ============ LEFT COL: TABS ============ */}
          <Col lg={6}>
            <div className="form-box-container">
              <div className="tabs-header-nav">
                {TABS.map((tab) => (
                  <div
                    key={tab}
                    className={`tab-nav-item ${activeTab === tab ? "active" : ""}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </div>
                ))}
              </div>

              <div className="tab-body-content">
                {activeTab === "الوصف" && (
                  <div className="textarea-wrapper">
                    <textarea
                      name="description"
                      className="pharmacy-textarea"
                      placeholder="اكتب ما تود إضافته من معلومات توضيحية أكثر هنا"
                      onChange={handleChange}
                    />
                  </div>
                )}

                {activeTab === "الصور *" && (
                  <div className="upload-images-wrapper">
                    <div className="upload-box">
                      <input type="file" accept="image/*" hidden id="images" onChange={handleUpload} />
                      <label htmlFor="images" className="upload-label">
                        <img src={uploadIcon} className="upload-icon-img" alt="" />
                        <p>{formData.imageUrl ? "تم رفع الصورة ✅" : "رفع الصورة"}</p>
                      </label>
                    </div>
                  </div>
                )}

                {activeTab === "روابط" && (
                  <div className="social-links-wrapper">
                    {[
                      { icon: facebookIcon, name: "facebook" },
                      { icon: instagramIcon, name: "instagram" },
                      { icon: twitterIcon, name: "twitter" },
                      { icon: chromeIcon, name: "website" },
                    ].map((link) => (
                      <div key={link.name} className="social-link-item">
                        <img src={link.icon} className="social-icon-img" alt="" />
                        <input name={link.name} className="social-input" onChange={handleChange} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Col>

        </Row>

        <div className="form-footer-action">
          <Button className="pharmacy-save-btn" type="submit" disabled={isLoading}>
            {isLoading ? "جاري الحفظ..." : "حفظ البيانات"}
          </Button>
        </div>
      </Form>

      {/* MAP */}
      {showMap && (
        <div className="map-overlay">
          <div className="map-modal">
            <div className="map-header">
              <span>حدد موقع الصيدلية</span>
              <button type="button" className="map-close" onClick={() => setShowMap(false)}>✕</button>
            </div>
            <MapContainer
              center={formData.location.latitude ? [formData.location.latitude, formData.location.longitude] : [30.0444, 31.2357]}
              zoom={13}
              style={{ height: "400px", width: "100%", borderRadius: "12px" }}
            >
              <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <LocationMarker formData={formData} setFormData={setFormData} setShowMap={setShowMap} />
            </MapContainer>
          </div>
        </div>
      )}
    </>
  );
};

export default DataPharmacy;
