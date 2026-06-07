import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import bbq from "../assets/bbq-fries.jpg";
import meatballs from "../assets/meatballs-potatoes.png";
import eggs from "../assets/eggs.png";
import peppers from "../assets/peppers.png";
import fish from "../assets/fish.png";
import pasta from "../assets/pasta.png";
import chicken from "../assets/chicken.png";

const gallery = [
  { img: bbq, title: "BBQ свински врат", text: "Домашен сос и картофи." },
  { img: peppers, title: "Пълнени чушки", text: "Класическа домашна кухня." },
  { img: fish, title: "Панирана риба", text: "Свежо предложение за обяд." },
  { img: pasta, title: "Паста с домати", text: "Леко и апетитно меню." },
  { img: meatballs, title: "Птиче гнездо", text: "Класика с печени картофи." },
  { img: eggs, title: "Домашни яйца", text: "Подходящи за обяд." },
  { img: chicken, title: "Пилешко", text: "Вкусно дневно предложение." },
];

export default function Gallery() {
  const carouselRef = useRef(null);

  const move = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const slide = carousel.querySelector(".food-slide");
    if (!slide) return;

    const gap = 16;
    const slideWidth = slide.offsetWidth + gap;

    carousel.scrollBy({
      left: direction * slideWidth,
      behavior: "smooth",
    });
  };

  return (
    <section id="gallery" className="food-carousel-section">
      <div className="food-carousel-head">
        <div>
          <p className="eyebrow">Галерия</p>
          <h2>Храна, която говори сама.</h2>
        </div>

        <div className="food-carousel-controls">
          <button onClick={() => move(-1)} aria-label="Previous image">
            <ChevronLeft size={22} />
          </button>

          <button onClick={() => move(1)} aria-label="Next image">
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      <div className="food-carousel-window" ref={carouselRef}>
        <div className="food-carousel-track">
          {gallery.map((item) => (
            <article className="food-slide" key={item.title}>
              <img src={item.img} alt={item.title} />

              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}