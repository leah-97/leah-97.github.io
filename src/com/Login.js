import React, { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Col, Form, Row, Button } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const navigate = useNavigate();
  const loc = useLocation();
  const orderData = loc.state || {};
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !pw) {
      alert("모든 항목을 입력하세요");
      return;
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pw);
      alert("로그인 성공!");
      setEmail("");
      setPw("");
      navigate(orderData.title ? "/pay2" : "/", { state: orderData });
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        alert("해당 이메일의 사용자를 찾을 수 없습니다.");
      } else if (error.code === "auth/wrong-password") {
        alert("비밀번호가 올바르지 않습니다.");
      } else if (error.code === "auth/invalid-email") {
        alert("이메일 형식이 올바르지 않습니다.");
      } else {
        alert("로그인 중 오류가 발생했습니다.");
      }
    }
  };

  return (
    <div className="login">
      <h3>로그인</h3>
      <Form onSubmit={handleLogin} className="form">
        <Form.Group as={Row} className="email" controlId="formPlaintextEmail">
          <Form.Label column sm="2">
            이메일
          </Form.Label>
          <Col sm="10">
            <Form.Control
              placeholder="이메일"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Col>
        </Form.Group>

        <Form.Group
          as={Row}
          className="password"
          controlId="formPlaintextPassword"
        >
          <Form.Label column sm="2">
            비밀번호
          </Form.Label>
          <Col sm="10">
            <Form.Control
              type="password"
              placeholder="비밀번호"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
          </Col>
        </Form.Group>

        <Button variant="primary" type="submit">
          로그인
        </Button>
      </Form>
    </div>
  );
};

export default Login;
