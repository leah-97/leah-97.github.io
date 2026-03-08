import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Form } from "react-bootstrap/";
const Detail = ({ data }) => {
  const { id } = useParams();

  const navigate = useNavigate();
  /*선택옵션 */
  const [option, setOption] = useState("상품을 선택하세요");
  /*수량 */
  const [qty, setQty] = useState(1);

  let product = data.find((item) => {
    return item.id === parseInt(id);
  });
  let step1 = product.price2.replace("원", "");
  let step2 = step1.replace(",", "");
  let step3 = parseInt(step2);
  // console.log(step3);

  //총가격

  let total = step3 * qty;
  // console.log(total);
  let totalPrice = `${total.toLocaleString()}원`;

  return (
    <div className="detailWrap">
      <div className="detailImg">
        <img src={`${process.env.PUBLIC_URL}/img/${product.img}`} />
      </div>
      <div className="detail ">
        <h4>{product.title}</h4>
        <div className="downWrap">
          <p>{product.price2}</p>
          {product.price && <p className="downPrice">{product.price}</p>}
        </div>
        <div className="line"></div>
        {product.sale && <p className="down">{product.sale} 할인</p>}
        <p>{product.ship}(50,000원 이상 구매 시 무료배송)</p>
        <div className="formWrap">
          <Form.Select
            aria-label="Default select example"
            onChange={(e) => {
              setOption(e.target.value);
              // console.log(option);
            }}
          >
            <option>상품을 선택하세요</option>
            <option value="레드">레드</option>
            <option value="블루">블루</option>
            <option value="블랙">블랙</option>
          </Form.Select>
          <p>선택한 상품 옵션 :{option} </p>
        </div>
        <div className="btnWrap">
          <button className="btn2" onClick={() => qty > 1 && setQty(qty - 1)}>
            -
          </button>{" "}
          <span>{qty}</span>
          <button className="btn2" onClick={() => setQty(qty + 1)}>
            +
          </button>
        </div>
        <p className="total"> 총가격 : {totalPrice}</p>
        <div className="btnWrap2">
          <button className="heart">
            <img src="/img/heart.png" alt="하트" />
          </button>
          <button className="cart">장바구니</button>
          <Button
            variant="info"
            className="pay"
            onClick={() =>
              navigate("/pay", {
                state: {
                  title: product.title,
                  option: option,
                  qty: qty,
                  totalPrice: totalPrice,
                },
              })
            }
          >
            구매하기
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Detail;
