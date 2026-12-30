import { BrowserRouter, Route, Routes } from "react-router";
import "./App.scss";
import { Home } from "./features/home/home";
import { MainMenu } from "./features/main-menu/main-menu";
import { DishDetails } from "./features/dish-details/dish-details";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/main-menu" element={<MainMenu />} />
          <Route path="/dish-details" element={<DishDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
