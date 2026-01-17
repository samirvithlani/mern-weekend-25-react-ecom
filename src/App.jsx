import reactLogo from "./assets/react.svg";
import AppRoutes from "./router/AppRoutes";
import viteLogo from "/vite.svg";
//import './App.css'

function App() {
  return (
    <>
      <div className="min-h-screen bg-[rgb(var(--bg))] text-[rgb(var(--text))]">
        <h1>HELLO</h1>
        <button className="mt-6 px-4 py-2 rounded bg-[rgb(var(--primary))] text-white hover:bg-red-900">
          Add
        </button>
        <button className="ml-4 px-4 py-2 rounded bg-[rgb(var(--secondary))] text-white"
        onClick={()=>{document.documentElement.classList.toggle("dark")}}
        >
          Dark
        </button>
      </div>

      <AppRoutes />
    </>
  );
}

export default App;
