import React from "react";
import { Link } from "react-router-dom";

const Card = ({ item }) => {
  // console.log(item);
  return (
    <li className="item-list">
      <Link to={`/product/${item.id}`}>
        <div className="imgWrap">
          <img src={`${process.env.PUBLIC_URL}/img/${item.img}`}></img>
        </div>
        <div className="item-listWord">
          <h4>{item.title}</h4>
          <div className="spanWrap">
            {item.sale && <span className="down">{item.sale}</span>}
            {item.price && <span className="downPrice">{item.price}</span>}
          </div>
          <p>{item.price2}</p>
        </div>
      </Link>
    </li>
  );
};

export default Card;
