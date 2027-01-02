import "./App.scss";
import { Route, Routes, useLocation, useNavigate } from "react-router";
import { Home } from "./features/home/home";
import { MainMenu } from "./features/main-menu/main-menu";
import { DishDetails } from "./features/dish-details/dish-details";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Go back
   */
  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className="container --app">
      {location.pathname !== "/" && (
        <div className="main-actions">
          <button onClick={goBack}>{"<"} Back</button>
        </div>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/main-menu" element={<MainMenu />} />
        <Route path="/dish-details" element={<DishDetails />} />
      </Routes>
    </div>
  );
}

export default App;
