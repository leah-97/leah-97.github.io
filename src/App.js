import logo from "./logo.svg";
import { Container, Nav, Navbar } from "react-bootstrap";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route, Link } from "react-router-dom";
import Electric from "./com/Electric";
import Bass from "./com/Bass";
import ProductAll from "./com/ProductAll";
import Acc from "./com/Acc";
import Card from "./com/Card";
import data from "./data/data";
import Detail from "./com/Detail";
import Event from "./com/Event";
import Board from "./com/Board";
import "./Board.css";
import Pay from "./com/Pay";
import Pay2 from "./com/Pay2";
import Login from "./com/Login";
import Signup from "./com/Signup";

function App() {
  return (
    <div className="App">
      <Navbar data-bs-theme="dark" className="header">
        <div className="container">
          <Navbar.Brand as={Link} to="/">
            Get a guitar
          </Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/electric">
              Electric
            </Nav.Link>
            <Nav.Link as={Link} to="/Bass">
              Bass
            </Nav.Link>
            <Nav.Link as={Link} to="/Acc">
              Acc
            </Nav.Link>
            <Nav.Link as={Link} to="/event">
              이벤트
            </Nav.Link>
            <Nav.Link as={Link} to="/board">
              게시판
            </Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/login">
              로그인
            </Nav.Link>
            <Nav.Link as={Link} to="/signup">
              회원가입
            </Nav.Link>
          </Nav>
        </div>
      </Navbar>

      <Routes>
        <Route
          path="/"
          element={<ProductAll data={data} Card={Card} />}
        ></Route>
        <Route
          path="/electric"
          element={<Electric data={data} Card={Card} />}
        ></Route>
        <Route path="/Bass" element={<Bass data={data} Card={Card} />}></Route>
        <Route path="/Acc" element={<Acc data={data} Card={Card} />}></Route>
        <Route path="/event" element={<Event />}></Route>
        <Route path="/pay" element={<Pay />}></Route>
        <Route path="/pay2" element={<Pay2 />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/signup" element={<Signup />}></Route>

        <Route path="/product/:id" element={<Detail data={data} />}></Route>
        <Route path="/Board" element={<Board />}></Route>
      </Routes>
    </div>
  );
}

export default App;
