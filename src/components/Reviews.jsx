import { Star } from "lucide-react";

const reviews = [
  {
    text: "Храната е много вкусна и добре приготвена - тип домашна. Персоналът е винаги усмихнат, позитивен и отзивчив.",
    name: "Lyubomira Kolova",
  },
  {
    text: "Често идвам тук, храната е много разнообразна и винаги добре направена. Персоналът е страшно приветлив.",
    name: "Александър К.",
  },
  {
    text: "Simple self-service local canteen with good size portions. Good for business lunch near the offices.",
    name: "Anton Frolov",
  },
];

export default function Reviews() {
  return (
    <section className="reviews">
      <div className="section-split">
        <div>
          <p className="eyebrow">Отзиви</p>
          <h2 className="section-title">Клиентите вече се връщат.</h2>
        </div>

        <div className="review-summary">
          <strong>4.6</strong>
          <span>Google рейтинг</span>
        </div>
      </div>

      <div className="reviews-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <div className="stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={18} fill="currentColor" />
              ))}
            </div>

            <p>“{review.text}”</p>
            <strong>{review.name}</strong>
            <span>Google Review</span>
          </article>
        ))}
      </div>
    </section>
  );
}