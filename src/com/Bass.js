import React from "react";

const Bass = ({ data, Card }) => {
  let filterItems = data.filter((bass) => {
    return bass.list === "b";
  });
  // console.log(filterItems);//
  return (
    <div className="bassItem">
      {/* <img src={`${process.env.PUBLIC_URL}/img/bass1.jpg`}></img> */}
      <h3>Bass</h3>
      <ul>
        {filterItems.map((item) => {
          return <Card item={item} />;
        })}
      </ul>
    </div>
  );
};

export default Bass;
