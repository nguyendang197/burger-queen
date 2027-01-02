import "./main-menu.scss";
import { MOCK_MAIN_MENU_ITEMS } from "../../common/mock/main-menu";
import { MenuCard } from "./components/menu-card";

const MainMenu = () => {
  const items = MOCK_MAIN_MENU_ITEMS;

  return (
    <div className="container --main-menu">
      <div className="items">
        {items.map((item: any) => {
          const { id, name, description, price } = item;

          return (
            <MenuCard key={id} properties={{ name, description, price }} />
          );
        })}
      </div>
    </div>
  );
};

export { MainMenu };
