import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./store/theme";
import { ShopProvider } from "./store/shop";
import { BlogProvider } from "./context/BlogContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { SearchModal } from "./components/SearchModal";
import { CompareBar } from "./components/CompareBar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ShopDetail from "./pages/ShopDetail";
import Compare from "./pages/Compare";
import Heritage from "./pages/Heritage";
import Atelier from "./pages/Atelier";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import About from "./pages/About";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import SuccessPage from "./pages/SuccessPage";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <ThemeProvider>
      <ShopProvider>
        <BlogProvider>
          <div className="bg-background text-foreground min-h-screen overflow-x-hidden font-sans">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:slug" element={<ShopDetail />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/success" element={<SuccessPage />} />
              <Route path="/heritage" element={<Heritage />} />
              <Route path="/atelier" element={<Atelier />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
            <SearchModal />
            <CompareBar />
          </div>
        </BlogProvider>
      </ShopProvider>
    </ThemeProvider>
  );
}
