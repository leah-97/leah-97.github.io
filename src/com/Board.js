import React from "react";
import List from "./List";
import Write from "./Write";
const Board = () => {
  return (
    <div className="boardWrap">
      <h3>내 문의 내역</h3>
      <div className="board">
        <Write />
        <List />
      </div>
    </div>
  );
};

export default Board;
