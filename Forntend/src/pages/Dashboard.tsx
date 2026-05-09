import { useEffect, useState } from 'react';
import api from '../services/api';
import Sidebar from '../components/Sidebar';

interface Request {
  id: number;
  equipment_name: string;
  quantity: number;
  status: string;
  priority: string;
  created_at: string;
}

export default function Dashboard() {

  const [requests, setRequests] = useState<Request[]>([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {

      const res = await api.get('/requests');

      setRequests(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (
    id: number,
    status: string
  ) => {
    try {

      await api.put(`/requests/${id}`, {
        status,
        admin_note: `Request ${status}`,
      });

      fetchRequests();

    } catch (error) {
      console.log(error);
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

        <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center justify-between mb-6">

          <div>
            <h2 className="text-2xl font-bold">
              Admin Dashboard
            </h2>

            <p className="text-gray-500 text-sm">
              Manage IT requests and equipment
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <p className="text-gray-500">
              Total Requests
            </p>

            <h3 className="text-3xl font-bold mt-2">
              {requests.length}
            </h3>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <p className="text-gray-500">
              Pending
            </p>

            <h3 className="text-3xl font-bold mt-2 text-yellow-500">
              {
                requests.filter(
                  (r) => r.status === 'pending'
                ).length
              }
            </h3>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <p className="text-gray-500">
              Approved
            </p>

            <h3 className="text-3xl font-bold mt-2 text-green-500">
              {
                requests.filter(
                  (r) => r.status === 'approved'
                ).length
              }
            </h3>
          </div>

        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="border-b text-left">
                <th className="py-4">ID</th>
                <th>Equipment</th>
                <th>Quantity</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {requests.map((request) => (

                <tr
                  key={request.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4">
                    #{request.id}
                  </td>

                  <td>
                    {request.equipment_name}
                  </td>

                  <td>
                    {request.quantity}
                  </td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(request.status)}`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td>
                    {
                      new Date(
                        request.created_at
                      ).toLocaleDateString()
                    }
                  </td>

                  <td>

                    <div className="flex gap-2">

                      <button
                        onClick={() =>
                          updateStatus(
                            request.id,
                            'approved'
                          )
                        }
                        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            request.id,
                            'rejected'
                          )
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                      >
                        Reject
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </main>

    </div>
  );
}