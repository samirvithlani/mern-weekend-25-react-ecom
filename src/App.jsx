import reactLogo from "./assets/react.svg";
import AppRoutes from "./router/AppRoutes";
import viteLogo from "/vite.svg";
//import './App.css'

function App() {
  return (
    <>
      {/* <div className="bg-blue-200">
        <h1 className="text-2xl text-blue-800 font-bold">Hello ALl</h1>
      </div>
      <div className="text-red-900 m-2">taiwind...</div>
      <button className="bg-blue-900 text-white px-4 py-2 mt-4 rounded">
        click ME
      </button> */}

      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-yellow-200 p-4 h-50 w-50 border rounded">
          this is box
        </div>
      </div>
      <AppRoutes />
    </>
  );
}

export default App;
