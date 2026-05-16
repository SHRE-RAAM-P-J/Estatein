import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import PropertiesPage from "./pages/PropertiesPage";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    const path = window.location.hash.replace("#", "") || "home";
    setCurrentPage(path);

    const handleHashChange = () => {
      setCurrentPage(window.location.hash.replace("#", "") || "home");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="app-container">
      <Navbar currentPage={currentPage} />
      <main>
        {currentPage === "home" && <Home />}
        {currentPage === "about" && <About />}
        {currentPage === "properties" && <PropertiesPage />}
      </main>
      <Footer />
    </div>
  );
}

export default App;