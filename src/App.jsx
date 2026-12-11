import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/home/Hero";
import Services from "./components/home/Services";
import PopularProducts from "./components/home/PopularProducts";
import TransformHome from "./components/home/TransformHome";

import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";


const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <PopularProducts />
      <TransformHome />
    </>
  );
};

const App = () => {
  return (
    <div className="min-h-screen bg-[#fbf6f2]">
      <Navbar />

      <main className="pt-[10vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;