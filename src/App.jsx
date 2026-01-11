
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";
import AiChat from "./components/AiChat";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/chat" replace />} />

        {/* ALL SIDEBAR LINKS */}
        <Route path="/chat" element={<AiChat />} />
        <Route path="/video" element={<AiChat />} />
        <Route path="/image" element={<AiChat />} />
        <Route path="/development" element={<AiChat />} />
      </Route>
    </Routes>
  );
}




