import React from "react";
import { Tabs, Tab } from "react-bootstrap";

const Event = () => {
  return (
    <div className="eventWrap">
      <Tabs
        defaultActiveKey="home"
        id="uncontrolled-tab-example"
        className="eventTab"
      >
        <Tab eventKey="home" title="진행중인 이벤트">
          <ul className="eventList">
            <li>
              <img src="./img/b1.png" alt="이벤트이미지"></img>
              리뷰 이벤트
            </li>
            <li>
              <img src="./img/b2.png" alt="이벤트이미지"></img>
              무료배송 이벤트
            </li>
            <li>
              <img src="./img/b3.png" alt="이벤트이미지"></img>
              쿠폰 이벤트
            </li>
            <li>
              <img src="./img/b4.png" alt="이벤트이미지"></img>
              당일배송 이벤트
            </li>
            <li>
              <img src="./img/b5.png" alt="이벤트이미지"></img>
              적립금 이벤트
            </li>
          </ul>
        </Tab>
        <Tab eventKey="profile" title="종료된 이벤트">
          <ul className="eventList">
            <li>
              <img src="./img/b6.png" alt="이벤트이미지"></img>
              겨울세일 이벤트
            </li>
            <li>
              <img src="./img/b7.png" alt="이벤트이미지"></img>
              기프트카드 이벤트
            </li>
          </ul>
        </Tab>
      </Tabs>
    </div>
  );
};

export default Event;
