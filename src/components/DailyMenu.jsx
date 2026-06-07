import { useMemo, useState } from "react";
import {
  Soup,
  UtensilsCrossed,
  Flame,
  Salad,
  CakeSlice,
  Leaf,
  Star,
  ChefHat,
} from "lucide-react";
import { menuItems } from "../data/menuData";

const categoryIcons = {
  Супи: Soup,
  Основни: UtensilsCrossed,
  Скара: Flame,
  Салати: Salad,
  Десерти: CakeSlice,
};

const tagIcons = {
  Веган: Leaf,
  Популярно: Star,
  "Chef choice": ChefHat,
};

export default function DailyMenu() {
  const [active, setActive] = useState(menuItems[0].category);

  const activeCategory = useMemo(
    () => menuItems.find((cat) => cat.category === active) || menuItems[0],
    [active]
  );

  const ActiveIcon = categoryIcons[activeCategory.category] || UtensilsCrossed;

  return (
    <section id="menu" className="daily-menu">
      <div className="daily-menu-header">
        <div>
          <p className="eyebrow">Дневно меню</p>
          <h2>Днешните предложения</h2>
        </div>

        <p>
          Ясно, бързо и удобно меню с категории, описания и цени.
        </p>
      </div>

      <div className="daily-menu-tabs">
        {menuItems.map((cat) => {
          const Icon = categoryIcons[cat.category] || UtensilsCrossed;

          return (
            <button
              key={cat.category}
              type="button"
              className={active === cat.category ? "active" : ""}
              onClick={() => setActive(cat.category)}
            >
              <Icon size={18} />
              <span>{cat.category}</span>
            </button>
          );
        })}
      </div>

      <div className="daily-menu-board">
        <div className="daily-menu-board-top">
          <div className="daily-menu-title">
            <span>
              <ActiveIcon size={22} />
            </span>
            <div>
              <h3>{activeCategory.category}</h3>
              <p>{activeCategory.items.length} предложения днес</p>
            </div>
          </div>
        </div>

        <div className="daily-menu-grid">
          {activeCategory.items.map((item) => {
            const TagIcon = item.tag ? tagIcons[item.tag] || Star : null;

            return (
              <article className="daily-menu-item" key={item.name}>
                <div className="daily-menu-item-main">
                  <h4>{item.name}</h4>
                  <p>{item.desc}</p>

                  {item.tag && (
                    <small>
                      <TagIcon size={13} />
                      {item.tag}
                    </small>
                  )}
                </div>

                <strong>{item.price}</strong>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}