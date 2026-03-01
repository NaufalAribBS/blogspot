import Home from "./Home"; // Home has a default export
import { Login } from "./Login"; // Login is exported as a named function
import { Register } from "./Register";

// re-export everything as named exports so the router can destructure them
export { Home, Login, Register };
