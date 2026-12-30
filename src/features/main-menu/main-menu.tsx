import { MOCK_MAIN_MENU_ITEMS } from "../../common/mock/main-menu";

const MainMenu = () => {
  const items = MOCK_MAIN_MENU_ITEMS;

  return (
    <div className="container --main-menu">
      <div className="items">
        {items.map((item: any) => {
          const { id, name, description, price } = item;

          return (
            <div key={id} className="item">
              <div className="item-name">{name}</div>
              <div>{description}</div>
              <div>${price}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { MainMenu };
