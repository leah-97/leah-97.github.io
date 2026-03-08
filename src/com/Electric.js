import React from "react";

const Electric = ({ data, Card }) => {
  let filterItems2 = data.filter((electric) => {
    return electric.list === "e";
  });
  console.log(filterItems2);
  return (
    <div className="electricItem">
      {/* <img src={`${process.env.PUBLIC_URL}/img/ele1.jpg`}></img> */}
      <h3>Electric</h3>
      <ul>
        {filterItems2.map((item) => {
          return <Card item={item} />;
        })}
      </ul>
    </div>
  );
};

export default Electric;
