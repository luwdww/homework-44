import Layout from "./components/Layout";
import { useAppContext } from "./context/UseAppContext";
import "./App.css";

function App() {
  const { theme } = useAppContext();

  return (
    <div className={theme === "light" ? "light-theme" : "dark-theme"}>
      <Layout />
    </div>
  );
}

export default App;
