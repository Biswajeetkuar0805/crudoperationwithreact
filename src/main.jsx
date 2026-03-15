import { createRoot } from "react-dom/client";
import App from "./App";
import './index.css';
import Globalcontext from "./crudoperation/context/Globalcontext";

createRoot(document.getElementById("root")).render(<Globalcontext>
    <App/>
</Globalcontext>)

