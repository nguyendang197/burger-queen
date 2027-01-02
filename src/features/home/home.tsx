import "./home.scss";
import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();

  /**
   * Go to main menu
   */
  const goToMainMenu = () => {
    navigate("/main-menu");
  };

  return (
    <div className="container --home">
      <div className="greetings">
        <div className="title">Welcome!</div>
        <div className="subtitle">How would you like your meal served?</div>
      </div>
      <div className="card-row">
        <div className="card" onClick={goToMainMenu}>
          Indoor
        </div>
        <div className="card" onClick={goToMainMenu}>
          Take-away
        </div>
      </div>
    </div>
  );
};

export { Home };
