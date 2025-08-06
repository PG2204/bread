import { useState, useEffect } from 'react';
export default function Productos() {
  const [productos, setProductos] = useState(() => {
    const data = localStorage.getItem('productos');
    return data ? JSON.parse(data) : [];
  });
  useEffect(() => {
    localStorage.setItem('productos', JSON.stringify(productos));
  }, [productos]);
  const addProducto = () => {
    const nombre = prompt('Nombre del producto');
    const precio = parseFloat(prompt('Precio (€)'));
    if (nombre && !isNaN(precio)) {
      setProductos([...productos, { id: Date.now(), nombre, precio }]);
    }
  };
  const deleteProducto = (id) => {
    setProductos(productos.filter(p => p.id !== id));
  };
  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">Productos</h1>
      <button onClick={addProducto} className="bg-blue-500 text-white p-2 rounded mb-4">+ Producto</button>
      {productos.map(p => (
        <div key={p.id} className="flex justify-between border-b py-2">
          <span>{p.nombre} - {p.precio.toFixed(2)}€</span>
          <button onClick={() => deleteProducto(p.id)} className="text-red-500">Eliminar</button>
        </div>
      ))}
    </div>
  );
}