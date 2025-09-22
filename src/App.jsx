import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RouteIndex } from "./helpers/RouteName";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={RouteIndex} element={<Layout />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
