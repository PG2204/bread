import { useState, useEffect } from 'react';
export default function Historial() {
  const [historial, setHistorial] = useState(() => {
    const data = localStorage.getItem('historial');
    return data ? JSON.parse(data) : [];
  });
  const deleteRegistro = (id) => {
    if (window.confirm('¿Eliminar registro?')) {
      const nuevoHistorial = historial.filter(h => h.id !== id);
      setHistorial(nuevoHistorial);
      localStorage.setItem('historial', JSON.stringify(nuevoHistorial));
    }
  };
  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">Historial de Compras</h1>
      {historial.map(h => (
        <div key={h.id} className="border-b py-2">
          <div className="flex justify-between">
            <span>{new Date(h.id).toLocaleString()} - {h.total.toFixed(2)}€</span>
            <button onClick={() => deleteRegistro(h.id)} className="text-red-500">Eliminar</button>
          </div>
          <ul className="ml-4 text-sm">
            {h.detalle.map(d => (
              <li key={d.id}>{d.nombre} x {d.cantidad} ({(d.precio * d.cantidad).toFixed(2)}€)</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}