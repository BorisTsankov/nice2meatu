import { ArrowRight, Clock, MapPin, Star } from "lucide-react";
import heroBg from "../assets/meatballs-potatoes.png";

export default function Hero() {
  return (
    <section
      className="hero hero-bg"
      id="home"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-copy hero-on-image">
        <p className="eyebrow">Nice2MeatU • Домашна храна в София</p>

        <h1>
          Топъл обяд, скара и кетъринг с вкус на истинска домашна кухня.
        </h1>

        <p className="hero-text">
          Прясно приготвено дневно меню, щедри порции и храна за офиси,
          екипи и събития. Бързо, вкусно и без излишни усложнения.
        </p>

        <div className="hero-actions">
          <a href="#menu" className="btn">
            Виж менюто <ArrowRight size={18} />
          </a>
          <a href="#contact" className="btn ghost">
            Направи запитване
          </a>
        </div>

        <div className="hero-meta">
          <span><Star size={17} /> 4.6 Google рейтинг</span>
          <span><Clock size={17} /> Обяд 10-20 лв</span>
          <span><MapPin size={17} /> София, Младост</span>
        </div>
      </div>
    </section>
  );
}