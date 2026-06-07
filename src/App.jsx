// App.jsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DailyMenu from "./components/DailyMenu";
import Catering from "./components/Catering";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DailyMenu />
        <Catering />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}