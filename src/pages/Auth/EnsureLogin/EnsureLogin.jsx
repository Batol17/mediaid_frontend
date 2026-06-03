import React, { useState, useRef } from "react";
import "./EnsureLogin.css";
import { useNavigate } from "react-router-dom";
import { useVerifyCodeMutation } from "../../../redux/features/auth/authApi";
import Cookies from "universal-cookie";

const EnsureLogin = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputRefs = useRef([]);

  const cookies = new Cookies();
  const navigate = useNavigate();

  const email = cookies.get("email");

  const [verifyCode, { isLoading, isError, isSuccess }] =
    useVerifyCodeMutation();

    const handleChange = (e, index) => {
      const value = e.target.value;
    
      if (!/^\d*$/.test(value)) return;
    
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
    
      // الانتقال للحقل التالي
      if (value && index < otp.length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    };
    
    const handleKeyDown = (e, index) => {
      if (e.key === "Backspace") {
        if (otp[index]) {
          const newOtp = [...otp];
          newOtp[index] = "";
          setOtp(newOtp);
        } else if (index > 0) {
          inputRefs.current[index - 1]?.focus();
    
          const newOtp = [...otp];
          newOtp[index - 1] = "";
          setOtp(newOtp);
        }
      }
    };
    const handlePaste = (e) => {
      e.preventDefault();
    
      const pasteData = e.clipboardData.getData("text").trim();
    
      if (!/^\d+$/.test(pasteData)) return;
    
      const pasted = pasteData.slice(0, 4).split("");
    
      const newOtp = [...otp];
    
      pasted.forEach((digit, i) => {
        newOtp[i] = digit;
      });
    
      setOtp(newOtp);
    
      const lastIndex = Math.min(pasted.length - 1, 3);
      inputRefs.current[lastIndex]?.focus();
    };

  const handleConfirm = async () => {
    const code = otp.join("");

    console.log(code, email);

    if (otp.some((digit) => digit === "")) {
      alert("يرجى إدخال رمز التحقق كامل");
      return;
    }

    try {
      const res = await verifyCode({
        verificationCode: code,
        email,
      }).unwrap();

      console.log("Verification success:", res);

      navigate("/data-pharmacy");
    } catch (err) {
      console.error("Verification failed:", err);
    }
  };

  const handleFocus = (e) => {
    e.target.select();
  };

  const handleResend = () => {
    console.log("Resending code...");
  };

  return (
    <div className="ensure-login-simple-container">
      <h1 className="ensure-login-simple-title">
        تأكيد الحساب!
      </h1>

      <p className="ensure-login-simple-description">
        لقد قمنا بإرسال رمز تحقق مكون من 4 خانات إلى
      </p>

      <p className="ensure-login-simple-email">
        {email}
      </p>

      <p className="ensure-login-simple-instruction">
        ادخل الرمز في الخانات
      </p>

      <div
  className="otp-simple-inputs"
  // dir="rtl"
>
  {otp.map((digit, index) => (
    <input
    key={index}
    type="text"
    inputMode="numeric"
    dir="ltr"
    className="otp-simple-input"
    value={digit}
    onChange={(e) => handleChange(e, index)}
    onKeyDown={(e) => handleKeyDown(e, index)}
    onFocus={handleFocus}
    onPaste={handlePaste}
    ref={(el) => (inputRefs.current[index] = el)}
    maxLength={1}
  />
  ))}
</div>
      <div
        className="resend-simple-link"
        onClick={handleResend}
      >
        إعادة إرسال الرمز
      </div>

      <button
        className="confirm-simple-button"
        onClick={handleConfirm}
        disabled={
          isLoading || otp.some((digit) => digit === "")
        }
      >
        {isLoading ? "جاري التحقق..." : "تأكيد الحساب"}
      </button>

      {isError && (
        <p style={{ color: "red" }}>
          فشل التحقق
        </p>
      )}

      {isSuccess && (
        <p style={{ color: "green" }}>
          تم التحقق بنجاح ✅
        </p>
      )}
    </div>
  );
};

export default EnsureLogin;