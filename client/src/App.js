// 1. Import 'Routes' alongside 'Router' and 'Route'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Join from "./components/Join/Join";
import Chat from "./components/Chat/Chat";

const App = () => (
  <Router>
    {/* 2. Wrap all your <Route> components inside <Routes> */}
    <Routes>
      {/* 3. Change 'component={Join}' to 'element={<Join />}' */}
      {/* 4. You can also remove 'exact' because it is the default behavior in v6 */}
      <Route
        path="/"
        element={<Join />}
      />
      <Route
        path="/chat"
        element={<Chat />}
      />
    </Routes>
  </Router>
);

export default App;
