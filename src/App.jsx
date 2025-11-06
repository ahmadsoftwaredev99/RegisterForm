import React, { useEffect } from "react";
import Routing from "./Routing";
import "./App.css";
import { useDispatch } from "react-redux";
import { fetchRealtimeData } from "./pages/store/slice/userSlice";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchRealtimeData());
  }, []);

  return (
    <>
      <Routing />
    </>
  );
};

export default App;
