import React from "react";
import { Form } from "react-bootstrap/";
import { useNavigate, useLocation } from "react-router-dom";
const Pay2 = () => {
  const location = useLocation();
  const { title, option, qty, totalPrice } = location.state || {};
  return (
    <div className="pay2Wrap">
      <h2>주문/결제</h2>
      <div className="line"></div>
      <div className="flexBox">
        <div className="left">
          <div className="address">
            <h3>배송지</h3>
            <input placeholder="배송지를 입력하세요."></input>
            <h3>휴대폰</h3>
            <input placeholder="휴대폰 번호를 입력하세요."></input>
          </div>
          <div className="ask">
            <h3>배송 요청사항</h3>
            <input placeholder="요청사항을 입력하세요."></input>
          </div>
          <div className="pay">
            <h3>결제수단</h3>
            <Form.Select>
              <option>결제수단을 선택하세요</option>
              <option value="card">카드</option>
              <option value="transfer">무통장 입금</option>
            </Form.Select>
          </div>
        </div>
        <div className="orderSummary">
          <h3>주문 상품</h3>
          <p>상품명: {title}</p>
          <p>옵션: {option}</p>
          <p>수량: {qty}</p>
          <p>총가격: {totalPrice}</p>
          <button>결제하기</button>
        </div>
      </div>
    </div>
  );
};

export default Pay2;
