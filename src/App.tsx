import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Trangchu from "./components/Trangchu";
import {ChiTietQuocGia, Bai1} from "./components/Bai1";
import Bai2 from "./components/Bai2";
import {Bai3, ChiTietPhim} from "./components/Bai3";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/trangchu">Trang chủ</Link>
        <Link to="/Bai1">Bài 1</Link>
        <Link to="/Bai2">Bài 2</Link>
        <Link to="/Bai3">Bài 3</Link>
      </nav>
      <Routes>
        <Route path="/trangchu" element={<Trangchu />} />
        <Route path="/Bai1" element={<Bai1 />} />
        <Route path="/Bai1/:name" element={<ChiTietQuocGia />} />
        <Route path="/Bai2" element={<Bai2 />} />
        <Route path="/Bai3" element={<Bai3 />} />
        <Route path="/Bai3/:imdbID" element={<ChiTietPhim />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
