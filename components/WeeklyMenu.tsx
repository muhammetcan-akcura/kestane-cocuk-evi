import { Icon } from "@/components/Doodle";
import { food, iconColors, menuLabels } from "@/lib/data";
import type { IconName } from "@/lib/doodle";

const mealIcons: IconName[] = ["cup", "bowl", "apple"];
const mealColors = ["#ffb000", "#2340f0", "#1fbf63"];

/** Hem ana sayfada hem /yemek-listesi sayfasında kullanılan çizimli haftalık menü panosu. */
export function WeeklyMenu() {
  return (
    <div className="menuBoard" aria-label="Haftalık yemek listesi">
      <div className="menuHead" aria-hidden="true">
        <span>{menuLabels[0]}</span>
        {menuLabels.slice(1).map((label, idx) => (
          <span key={label} className="menuHeadMeal">
            <Icon name={mealIcons[idx]} color={mealColors[idx]} seed={410 + idx} />
            {label}
          </span>
        ))}
      </div>

      <div className="menuList">
        {food.map((row, dayIdx) => (
          <article
            key={row[0]}
            className="menuDayCard"
            style={{ "--accent": iconColors[dayIdx % iconColors.length] } as React.CSSProperties}
          >
            <div className="menuDayName">
              <span className="menuDayDot" aria-hidden="true" />
              <h3>{row[0]}</h3>
            </div>
            <div className="menuMeals">
              {row.slice(1).map((item, mealIdx) => (
                <div key={mealIdx} className="menuMeal">
                  <div className="menuMealLabel">
                    <Icon name={mealIcons[mealIdx]} color={mealColors[mealIdx]} seed={500 + dayIdx * 10 + mealIdx} />
                    <span>{menuLabels[mealIdx + 1]}</span>
                  </div>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
