// Layout.jsx (Ví dụ React/JSX)
import Header from "./components/Header.jsx";
import { Outlet } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Carousel from "./components/Carousel";

const Layout = () => {
  return (
    <div>
      <Header />
      <Carousel />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
