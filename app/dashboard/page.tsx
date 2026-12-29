'use client';
// Simple dashboard – connect to Supabase or DB in production
const mockLeads = [
  { id: 1, name: 'John Doe', phone: '555-1234', issue: 'AC not cooling', urgency: 'urgent', status: 'new' },
  { id: 2, name: 'Jane Smith', phone: '555-5678', issue: 'Furnace tune-up', urgency: 'normal', status: 'contacted' },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">HVAC Leads Dashboard</h1>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Phone</th>
                <th className="p-3 text-left">Issue</th>
                <th className="p-3 text-left">Urgency</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockLeads.map(lead => (
                <tr key={lead.id} className="border-t">
                  <td className="p-3">{lead.name}</td>
                  <td className="p-3">{lead.phone}</td>
                  <td className="p-3">{lead.issue}</td>
                  <td className="p-3 capitalize">{lead.urgency}</td>
                  <td className="p-3"><span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">{lead.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-gray-600">Connect Supabase for real data, auth, and multi-tenant contractor accounts.</p>
      </div>
    </div>
  );
}
