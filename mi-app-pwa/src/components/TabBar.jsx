import { Link, useLocation } from 'react-router-dom';
export function TabBar() {
  const location = useLocation();
  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-around bg-white border-t p-2">
      <Link to="/" className={location.pathname === '/' ? 'font-bold' : ''}>Registro</Link>
      <Link to="/productos" className={location.pathname === '/productos' ? 'font-bold' : ''}>Productos</Link>
      <Link to="/historial" className={location.pathname === '/historial' ? 'font-bold' : ''}>Historial</Link>
    </div>
  );
}