import React, { useState } from "react";
import Header from "./components/Header";
import Home from "./page/Home";
import Plant from "./page/Plant";
import Animal from "./page/Animal";
import Bushes from "./page/Bushes";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
        case "home":
            return <Home />;
        case "plant":
            return <Plant />;
        case "animal":
            return <Animal />;
        case "bushes":
            return <Bushes />;
        default:
            return <Home />;
    }
  };

  const handleNavClick = (page) => {
    setCurrentPage(page);
  };

   return (
     <>
       <Header
         brand={{ text: "plant", href: "#" }}
         links={[
           { label: "Главная", href: "#", onClick: () => handleNavClick("home") },
           { label: "Растения", href: "#", onClick: () => handleNavClick("plant") },
           { label: "Животные", href: "#", onClick: () => handleNavClick("animal") },
           { label: "Кустарники", href: "#", onClick: () => handleNavClick("bushes")},
         ]}
       />
       <main style={{ padding: 24, color: "#e7e9ee", background: "#0b0e14", minHeight: "100vh" }}>
        {renderPage()}
       </main>
    </>
  );
}