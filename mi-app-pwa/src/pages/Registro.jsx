import { useState, useEffect } from 'react';
export default function Registro() {
  const [productos, setProductos] = useState(() => {
    const data = localStorage.getItem('productos');
    return data ? JSON.parse(data) : [];
  });
  const [pedido, setPedido] = useState({});
  const [total, setTotal] = useState(0);
  useEffect(() => {
    const suma = Object.entries(pedido).reduce((acc, [id, cantidad]) => {
      const producto = productos.find(p => p.id.toString() === id);
      return acc + (producto ? producto.precio * cantidad : 0);
    }, 0);
    setTotal(suma);
  }, [pedido, productos]);
  const addToPedido = (id) => {
    setPedido({ ...pedido, [id]: (pedido[id] || 0) + 1 });
  };
  const removeFromPedido = (id) => {
    const newPedido = { ...pedido };
    if (newPedido[id] > 1) {
      newPedido[id]--;
    } else {
      delete newPedido[id];
    }
    setPedido(newPedido);
  };
  const confirmarCompra = () => {
    const historial = JSON.parse(localStorage.getItem('historial') || '[]');
    const detalle = productos.filter(p => pedido[p.id]).map(p => ({ ...p, cantidad: pedido[p.id] }));
    localStorage.setItem('historial', JSON.stringify([{ id: Date.now(), detalle, total }, ...historial]));
    setPedido({});
  };
  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">Registro de Compra</h1>
      {productos.map(p => (
        <div key={p.id} className="flex justify-between border-b py-2">
          <span>{p.nombre} - {p.precio.toFixed(2)}€</span>
          <div className="flex items-center gap-2">
            <button onClick={() => removeFromPedido(p.id)} className="px-2">-</button>
            <span>{pedido[p.id] || 0}</span>
            <button onClick={() => addToPedido(p.id)} className="px-2">+</button>
          </div>
        </div>
      ))}
      <div className="mt-4">Total: {total.toFixed(2)}€</div>
      <button onClick={confirmarCompra} className="bg-green-500 text-white p-2 rounded mt-4">Confirmar Compra</button>
    </div>
  );
}