import "./menu-card.scss";

const MenuCard = ({ properties }: any) => {
  const { name, description, price } = properties;

  /**
   * Add to cart
   */
  const addToCart = () => {};

  return (
    <div className="item">
      <div className="info">
        <div className="item-name">{name}</div>
        <div>{description}</div>
        <div className="price">${price}</div>
      </div>
      <div className="actions">
        <button onClick={addToCart}>+ Add to cart</button>
      </div>
    </div>
  );
};

export { MenuCard };
