import { Outlet, useMatches } from "react-router";
import { useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const Mainlayout = () => {
  const matches = useMatches();

  // Dynamic page title
  useEffect(() => {
    const title = matches
      .slice()
      .reverse()
      .find(match => match.handle?.title)?.handle?.title;

    if (title) {
      document.title = title;
    }
  }, [matches]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Mainlayout;
