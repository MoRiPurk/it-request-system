import { useEffect, useState } from 'react';
import api from '../services/api';
import Sidebar from '../components/Sidebar';
import { getStoredUser } from '../services/auth';

interface Equipment {
  id: number;
  name: string;
  description: string;
  stock: number;
}

interface Request {
  id: number;
  equipment_name: string;
  quantity: number;
  status: string;
  priority: string;
  created_at: string;
}

export default function EmployeeDashboard() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [equipmentId, setEquipmentId] = useState<number | 'select'>('select');
  const [quantity, setQuantity] = useState(1);
  const [priority, setPriority] = useState('normal');
  const [reason, setReason] = useState('');

  const user = getStoredUser();

  useEffect(() => {
    fetchRequests();
    fetchEquipments();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/requests');
      setRequests(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchEquipments = async () => {
    try {
      const res = await api.get('/equipments');
      setEquipments(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const submitRequest = async () => {
    if (equipmentId === 'select' || quantity < 1 || !reason) {
      alert('Please select equipment and provide a reason.');
      return;
    }

    try {
      await api.post('/requests', {
        equipment_id: equipmentId,
        quantity,
        priority,
        reason,
      });

      setEquipmentId('select');
      setQuantity(1);
      setPriority('normal');
      setReason('');
      fetchRequests();
    } catch (error) {
      console.log(error);
      alert('Unable to create request.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-yellow-100 text-yellow-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />
      <main className="flex-1 p-6">
        <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-4 md:flex-row items-start md:items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">Employee Dashboard</h2>
            <p className="text-gray-500 text-sm">
              Welcome, {user?.name ?? 'Employee'}.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <p className="text-gray-500">Your Requests</p>
            <h3 className="text-3xl font-bold mt-2">{requests.length}</h3>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <p className="text-gray-500">Pending</p>
            <h3 className="text-3xl font-bold mt-2 text-yellow-500">
              {requests.filter((r) => r.status === 'pending').length}
            </h3>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <p className="text-gray-500">Approved</p>
            <h3 className="text-3xl font-bold mt-2 text-green-500">
              {requests.filter((r) => r.status === 'approved').length}
            </h3>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="text-xl font-semibold mb-4">Create New Request</h3>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-sm text-gray-600">Equipment</span>
              <select
                value={equipmentId}
                onChange={(e) => setEquipmentId(Number(e.target.value))}
                className="w-full border rounded-xl px-4 py-3 mt-2"
              >
                <option value="select">Select equipment</option>
                {equipments.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} ({item.stock} in stock)
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm text-gray-600">Quantity</span>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full border rounded-xl px-4 py-3 mt-2"
              />
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm text-gray-600">Reason</span>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={4}
                className="w-full border rounded-xl px-4 py-3 mt-2"
              />
            </label>

            <label className="block">
              <span className="text-sm text-gray-600">Priority</span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 mt-2"
              >
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </label>

            <button
              onClick={submitRequest}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-sm font-medium transition"
            >
              Send Request
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 overflow-x-auto">
          <h3 className="text-xl font-semibold mb-4">Your Requests</h3>

          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="py-4">ID</th>
                <th>Equipment</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {requests.map((request) => (
                <tr key={request.id} className="border-b hover:bg-gray-50">
                  <td className="py-4">#{request.id}</td>
                  <td>{request.equipment_name}</td>
                  <td>{request.quantity}</td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}
                    >
                      {request.status}
                    </span>
                  </td>
                  <td>{request.priority}</td>
                  <td>{new Date(request.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
