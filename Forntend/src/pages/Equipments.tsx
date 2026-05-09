import { useEffect, useState } from 'react';
import api from '../services/api';
import { isAdmin } from '../services/auth';
import Sidebar from '../components/Sidebar';

interface Equipment {
  id: number;
  name: string;
  description: string;
  stock: number;
}

type SortKey = 'id' | 'name' | 'stock';
type SortOrder = 'asc' | 'desc';

export default function Equipments() {
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState(0);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('id');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const admin = isAdmin();

  useEffect(() => {
    fetchEquipments();
  }, []);

  const fetchEquipments = async () => {
    try {
      const res = await api.get('/equipments');
      setEquipments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createEquipment = async () => {
    try {
      await api.post('/equipments', {
        name,
        description,
        stock,
        image_url: '',
      });

      setName('');
      setDescription('');
      setStock(0);

      fetchEquipments();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteEquipment = async (id: number) => {
    try {
      await api.delete(`/equipments/${id}`);
      setEquipments((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const filteredEquipments = equipments.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase()) ||
  item.description.toLowerCase().includes(search.toLowerCase())
);

  const sortedEquipments = [...filteredEquipments].sort((a, b) => {
    let valA = a[sortKey];
    let valB = b[sortKey];

    if (typeof valA === 'string') {
      valA = valA.toLowerCase();
      valB = (valB as string).toLowerCase();
    }

    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h1 className="text-2xl font-bold mb-6">Equipments</h1>

        {admin ? (
          <>
            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Equipment Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border rounded-xl px-4 py-3"
              />

              <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border rounded-xl px-4 py-3"
              />

              <input
                type="number"
                placeholder="Stock"
                value={stock}
                onChange={(e) => setStock(Number(e.target.value))}
                className="border rounded-xl px-4 py-3"
              />
            </div>

            <button
              onClick={createEquipment}
              className="mt-5 bg-blue-600 hover:bg-blue-700 active:scale-95 transition text-white px-6 py-3 rounded-xl shadow-sm font-medium"
            >
              Add Equipment
            </button>
          </>
        ) : (
          <div className="p-4 rounded-xl bg-yellow-50 text-yellow-800">
            You can view equipment, but only admins may add or remove items.
          </div>
        )}
      </div>
        <div className="mb-4">
            <input
                type="text"
                placeholder="Search equipment..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-80 border rounded-xl px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-400"
            />
        </div>
      <div className="flex gap-2 mb-4">

        <button
            onClick={() => toggleSort('id')}
            className={`px-4 py-2 rounded-xl border transition flex items-center gap-2 text-sm font-medium
            ${sortKey === 'id'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white hover:bg-gray-100'
            }`}
        >
            Sort ID
            {sortKey === 'id' && (
            <span>
                {sortOrder === 'asc' ? '↑' : '↓'}
            </span>
            )}
        </button>
        <button
            onClick={() => toggleSort('name')}
            className={`px-4 py-2 rounded-xl border transition flex items-center gap-2 text-sm font-medium
            ${sortKey === 'name'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white hover:bg-gray-100'
            }`}
        >
            Sort Name
            {sortKey === 'name' && (
            <span>
                {sortOrder === 'asc' ? '↑' : '↓'}
            </span>
            )}
        </button>
        <button
            onClick={() => toggleSort('stock')}
            className={`px-4 py-2 rounded-xl border transition flex items-center gap-2 text-sm font-medium
            ${sortKey === 'stock'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white hover:bg-gray-100'
            }`}
        >
            Sort Stock
            {sortKey === 'stock' && (
            <span>
                {sortOrder === 'asc' ? '↑' : '↓'}
            </span>
            )}
        </button>
    </div>
        <table className="w-full">
          <thead>
            <tr className="border-b text-left">
              <th>Name</th>
              <th>Description</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {sortedEquipments.map((item) => (
              <tr key={item.id} className="border-b">
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.stock}</td>

                <td>
                  {admin ? (
                    <button
                      onClick={() => deleteEquipment(item.id)}
                      className="bg-red-500 hover:bg-red-600 active:scale-95 transition text-white px-3 py-1.5 rounded-lg text-sm font-medium shadow-sm"
                    >
                      Delete
                    </button>
                  ) : (
                    <span className="text-gray-400 text-sm">Admin only</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}