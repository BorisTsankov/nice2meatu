import { BriefcaseBusiness, PartyPopper, MessageCircle, Check } from "lucide-react";

const packages = [
  {
    icon: BriefcaseBusiness,
    name: "Офис обяд",
    price: "от 12 лв / човек",
    text: "Практично меню за екипи, работни срещи и ежедневни фирмени обяди.",
    features: ["Основно ястие", "Салата или гарнитура", "Доставка до офис"],
  },
  {
    icon: PartyPopper,
    name: "Събития и поводи",
    price: "по запитване",
    text: "Плата, скара, гарнитури и десерти за частни и бизнес събития.",
    features: ["Месни плата", "Вегетариански опции", "Домашни десерти"],
    highlighted: true,
  },
  {
    icon: MessageCircle,
    name: "Персонално меню",
    price: "индивидуална оферта",
    text: "Меню според броя гости, бюджет, повод и предпочитания.",
    features: ["Гъвкаво меню", "Консултация", "Оферта до 24 часа"],
  },
];

export default function Catering() {
  return (
    <section id="catering" className="catering">
      <div className="section-split light">
        <div>
          <p className="eyebrow">Кетъринг</p>
          <h2 className="section-title">
  Кетъринг за офиси и събития.
</h2>
        </div>

        <p className="section-subtitle">
  Подготвяме обяд, плата и персонални менюта според броя хора, бюджета и повода.
</p>
      </div>

      <div className="catering-grid">
        {packages.map((pack) => {
          const Icon = pack.icon;

          return (
            <article
              className={`catering-card ${pack.highlighted ? "featured" : ""}`}
              key={pack.name}
            >
              <div className="package-icon">
                <Icon size={26} />
              </div>

              <p className="package-price">{pack.price}</p>
              <h3>{pack.name}</h3>
              <p>{pack.text}</p>

              <ul>
                {pack.features.map((feature) => (
                  <li key={feature}>
                    <Check size={17} />
                    {feature}
                  </li>
                ))}
              </ul>

              <a href="#contact">Изпрати запитване</a>
            </article>
          );
        })}
      </div>
    </section>
  );
}