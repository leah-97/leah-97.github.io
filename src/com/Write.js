import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Form, Button } from "react-bootstrap";

const Write = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title) {
      alert("제목을 입력해주세요");
      return;
    }
    if (!content) {
      alert("내용을 입력해주세요");
      return;
    }

    await addDoc(collection(db, "posts"), {
      title,
      content,
      createdAt: serverTimestamp(),
    });
    setTitle("");
    setContent("");
  };
  return (
    <div className="writeWrap">
      {" "}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="ask-title" controlId="exampleForm.ControlInput1">
          <Form.Label>제목</Form.Label>
          <Form.Control
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목을 입력해주세요"
          />
        </Form.Group>
        <Form.Group
          className="ask-contents"
          controlId="exampleForm.ControlTextarea1"
        >
          <Form.Label>문의사항</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="내용을 입력해주세요"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </Form.Group>
        <Button variant="primary" type="submit" className="writeBtn">
          글쓰기
        </Button>
      </Form>
    </div>
  );
};

export default Write;
