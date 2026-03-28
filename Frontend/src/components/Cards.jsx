import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Cards = () => {
  const features = [
    { title: "Easy Test Creation", description: "Select class, book, unit & test type (MCQs, Short, Long).", icon: "📝" },
    { title: "Edit & Customize", description: "Modify questions anytime before finalizing the test.", icon: "✏️" },
    { title: "Admin & Teacher Panels", description: "Manage users, subjects, and test settings.", icon: "👩‍🏫" },
    { title: "Download & Print", description: "Generate PDF test papers instantly.", icon: "📄" },
    { title: "Secure & Reliable", description: "Cloud-based system with data protection.", icon: "🔒" },
    { title: "Subscription Plans", description: "Affordable pricing for every teacher's needs.", icon: "💰" }
  ];

  return (
    <section className="py-10 px-5 bg-base-200 text-neutral-content text-center">
      <h2 className="text-3xl font-bold text-primary mb-6">🚀 Key Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div key={index} className="card bg-base-300 shadow-xl p-6">
            <div className="text-5xl">{feature.icon}</div>
            <h3 className="text-xl font-semibold mt-3">{feature.title}</h3>
            <p className="text-neutral-content">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
  

};

export default Cards;
