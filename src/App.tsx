// App.tsx
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./Pages/AppRoutes";
import { UserProvider } from "./context/UserContext";
import { ChatProvider } from "./context/ChatContext";
import "./index.css"; // Tailwind CSS

function App() {
  return (
    <Router>
      <UserProvider>
        <ChatProvider>
          <AppRoutes />
        </ChatProvider>
      </UserProvider>
    </Router>
  );
}

export default App;
