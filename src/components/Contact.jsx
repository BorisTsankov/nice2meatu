import {
  MapPin,
  Phone,
  Send,
  Clock,
  Mail,
  Globe,
  Utensils,
} from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-copy">
        <p className="eyebrow">Контакти</p>

        <h2 className="section-title">Контакти и кетъринг</h2>

        <p>
          Заповядайте на място за дневно приготвена домашна храна. За фирмени
          обяди, събития и по-големи групи изпратете запитване предварително.
        </p>

        <div className="contact-info-list">
          <span>
            <MapPin size={18} />
            <a
              href="https://maps.app.goo.gl/PMC9Qrm1f5gid2ex9"
              target="_blank"
              rel="noreferrer"
            >
              м. Къро, ul. "Mihail Tenev" 6, 1784 Sofia, Bulgaria
            </a>
          </span>

          <span>
            <Phone size={18} />
            <a href="tel:+359898530396">+359 89 853 0396</a>
          </span>

          <span>
            <Mail size={18} />
            <a href="mailto:glutony@abv.bg">glutony@abv.bg</a>
          </span>

          <span>
            <Globe size={18} />
            <a
              href="https://www.facebook.com/profile.php?id=100086161707524"
              target="_blank"
              rel="noreferrer"
            >
              Facebook страница
            </a>
          </span>

          <span>
            <Clock size={18} />
            Понеделник - Петък: 08:00 - 18:00
          </span>

          <span>
            <Clock size={18} />
            Събота - Неделя: Затворено
          </span>

          <span>
            <Utensils size={18} />
            Дневно меню • Храна на място • Кетъринг
          </span>
        </div>
      </div>

      <div className="contact-card">
        <h3>Изпрати запитване</h3>

        <form>
          <input placeholder="Вашето име" />
          <input placeholder="Телефон или имейл" />

          <select defaultValue="">
            <option value="" disabled>
              Тип запитване
            </option>
            <option>Въпрос за дневното меню</option>
            <option>Кетъринг</option>
            <option>Фирмен обяд</option>
            <option>Друго</option>
          </select>

          <textarea placeholder="Напишете какво ви трябва..." rows="5" />

          <button type="button">
            Изпрати <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}