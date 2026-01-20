import React from "react";
import { Link } from "react-router-dom";
import coffeeCupSvg from "../assets/svg/coffee-cup.svg";

const NotFound: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-56">
      <div className="text-center max-w-2xl">
        <div className="relative ">
          <div className="text-[80px] md:text-[80px] font-bold text-[#4f2d20] opacity-60 ">
            <h1 className="z-40">404</h1>
          </div>
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              backgroundImage:
                "url(https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif)",
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              height: "300px",
              marginTop: "-350px",
            }}
          />
        </div>

        <div className="space-y-4 ">
          <h1 className="text-4xl md:text-2xl font-bold text-[#4f2d20]">
            Ой! Ви заблукали
          </h1>
          <p className="text-md text-[#7c4936] mb-6">
            Схоже, ця сторінка відправилась у кавову подорож і ще не
            повернулась...
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#4f2d20] text-[#f9f3e9] rounded-full 
                     hover:bg-[#7c4936] transition-all duration-300 
                     font-medium text-md shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <img src={coffeeCupSvg} alt="Coffee" className="w-6 h-6 self-end" />
            Повернутись додому
          </Link>
        </div>

        <div className="mt-12 flex justify-center gap-4">
          <img
            src={coffeeCupSvg}
            alt="Coffee"
            className="w-10 h-10 animate-bounce"
          />
          <img
            src={coffeeCupSvg}
            alt="Coffee"
            className="w-10 h-10 animate-bounce"
            style={{ animationDelay: "0.2s" }}
          />
          <img
            src={coffeeCupSvg}
            alt="Coffee"
            className="w-10 h-10 animate-bounce"
            style={{ animationDelay: "0.4s" }}
          />
        </div>
      </div>
    </section>
  );
};

export default NotFound;
