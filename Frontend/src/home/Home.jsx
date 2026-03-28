import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import Freebook from "../components/Freebook";
import Footer from "../components/Footer";
import HowItWorks from "../components/Howitworks";

function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <Freebook />
      <HowItWorks />
      <Footer />
    </>
  );
}

export default Home;
