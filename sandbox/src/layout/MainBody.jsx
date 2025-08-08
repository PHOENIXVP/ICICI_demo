import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
// import ScrollComponent from "../components/reusable/ScrollComponent";

function MainBody() {
  return (
    <>
      <Navbar />
      <main id="main" className="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MainBody;
