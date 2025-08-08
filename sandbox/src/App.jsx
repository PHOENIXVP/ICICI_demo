import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "./App.css";
import { RouterProvider } from "react-router-dom";
import Routing from "./routing/Routing";
// import Navbar from "./layout/Navbar";
// import MainBody from "./layout/MainBody";
// import Footer from "./layout/Footer";

function App() {
  return (
    <>
      <RouterProvider router={Routing} />
      {/* <Navbar />
      <MainBody />
      <Footer /> */}
    </>
  );
}

export default App;
