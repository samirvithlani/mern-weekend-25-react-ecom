import { useEffect } from "react";
import reactLogo from "./assets/react.svg";
import AppRoutes from "./router/AppRoutes";
import viteLogo from "/vite.svg";
import { useDispatch } from "react-redux";
import { fetchContent } from "./redux/ContentSlice";
//import './App.css'

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    
    dispatch(fetchContent())
  }, []);

  return (
    <>
      <AppRoutes />
    </>
  );
}

export default App;
