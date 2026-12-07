import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import ToolsPage from "./pages/ToolsPage.jsx";
import ToolPage from "./pages/ToolPage.jsx";
import FactsPage from "./pages/FactsPage.jsx";
import { AppProvider } from "./context/AppContext.jsx";

export default function App() {
  return <AppProvider><Routes><Route element={<Layout/>}>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/tools" element={<ToolsPage/>}/>
    <Route path="/favourites" element={<ToolsPage favouritesOnly/>}/>
    <Route path="/tools/:toolId" element={<ToolPage/>}/>
    <Route path="/facts" element={<FactsPage/>}/>
    <Route path="*" element={<HomePage/>}/>
  </Route></Routes></AppProvider>;
}
