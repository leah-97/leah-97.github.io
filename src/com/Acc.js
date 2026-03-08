import React from "react";

const Acc = ({ data, Card }) => {
  let filterItems = data.filter((acc) => {
    return acc.list === "a";
  });
  // console.log(filterItems);//
  return (
    <div className="accItem">
      <h3>Acc</h3>
      <ul>
        {filterItems.map((item) => {
          return <Card item={item} />;
        })}
      </ul>
    </div>
  );
};

export default Acc;
