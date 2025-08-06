import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { TabBar } from './components/TabBar';
import Productos from './pages/Productos';
import Registro from './pages/Registro';
import Historial from './pages/Historial';
export default function App() {
  return (
    <Router>
      <div className="pb-16">
        <Routes>
          <Route path="/" element={<Registro />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/historial" element={<Historial />} />
        </Routes>
        <TabBar />
      </div>
    </Router>
  );
}