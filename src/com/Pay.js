import React from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Login from "./Login";

const Pay = () => {
  const navigate = useNavigate();
  const loc = useLocation();
  const orderData = loc.state || {};
  return (
    <div className="payLogin">
      <h4>로그인</h4>

      <div className="btnWrap">
        <button onClick={() => navigate("/login", { state: orderData })}>
          기존회원로그인
        </button>
        <button onClick={() => navigate("/signup", { state: orderData })}>
          회원가입
        </button>
      </div>
    </div>
  );
};

export default Pay;
