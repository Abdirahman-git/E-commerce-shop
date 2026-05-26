import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";

function App() {
  return <div>
    <Toaster />
    <Outlet />
    <Footer />
  </div>
}

export default App;