import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import axios from "axios";
import Cards from "./Cards";
import { FileText, Edit, UserCheck, Download, Shield, DollarSign } from "lucide-react";

// Features Section Component
const FeaturesSection = () => {
  const features = [
  { title: "Easy Test Creation", description: "Select class, book, unit & test type.", icon: <FileText size={50} /> },
  { title: "Edit & Customize", description: "Modify questions anytime before finalizing.", icon: <Edit size={50} /> },
  { title: "Admin & Teacher Panels", description: "Manage users and test settings.", icon: <UserCheck size={50} /> },
  { title: "Download & Print", description: "Generate PDF test papers instantly.", icon: <Download size={50} /> },
  { title: "Secure & Reliable", description: "Cloud-based system with protection.", icon: <Shield size={50} /> },
  { title: "Subscription Plans", description: "Affordable pricing for teachers.", icon: <DollarSign size={50} /> }
];

return (
  <section className="py-10 px-5 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-center transition-all duration-300">
    <h2 className="text-3xl font-bold text-primary mb-6">🚀 Key Features</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <div key={index} className="card bg-white dark:bg-gray-800 shadow-xl p-6 transition-all duration-300">
          <div className="text-5xl">{feature.icon}</div>
          <h3 className="text-xl font-semibold mt-3 text-gray-900 dark:text-white">{feature.title}</h3>
          <p className="text-gray-700 dark:text-gray-300">{feature.description}</p>
        </div>
      ))}
    </div>
  </section>
);
};

function Freebook() {
  const [book, setBook] = useState([]);

  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/book");
        const data = res.data.filter((data) => data.category === "Free");
        console.log(data);
        setBook(data);
      } catch (error) {
        console.log(error);
      }
    };
    getBook();
  }, []);

  var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3, slidesToScroll: 3, infinite: true, dots: true },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 2, slidesToScroll: 2, initialSlide: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  return (
    <>
      {/* <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-semibold text-xl pb-2">Free Offered Courses</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusantium veritatis alias pariatur ad dolor
            repudiandae eligendi corporis nulla non suscipit, iure neque earum?
          </p>
        </div>

        <div>
          <Slider {...settings}>
            {book.map((item) => (
              <Cards item={item} key={item.id} />
            ))}
          </Slider>
        </div>
      </div> */}

      {/* Features Section */}
      <FeaturesSection />
    </>
  );
}

export default Freebook;
