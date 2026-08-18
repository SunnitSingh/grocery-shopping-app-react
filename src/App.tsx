import { BrowserRouter } from "react-router-dom";
import Navbar from "./component/Navbar";
import { CartProvider } from "./context/CardContext";
import Routing from "./Routing/Routing";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>

        <Navbar />

        <Routing />

      </CartProvider>
    </BrowserRouter>
  );
}

export default App;