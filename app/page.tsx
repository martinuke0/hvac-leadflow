'use client';
import { useState } from 'react';

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', issue: '', urgency: 'normal' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: POST to API / Supabase
    console.log('Lead:', form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow max-w-md text-center">
          <h1 className="text-2xl font-bold text-green-600 mb-4">Request Received!</h1>
          <p>A local HVAC pro will contact you shortly. Thanks for using HVAC LeadFlow.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-2">Need AC/HVAC Repair?</h1>
        <p className="text-center text-gray-600 mb-6">Fast local service in high-demand areas. Get matched now.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required className="w-full p-3 border rounded" placeholder="Your Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input required className="w-full p-3 border rounded" placeholder="Phone" type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          <input required className="w-full p-3 border rounded" placeholder="Address" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
          <textarea required className="w-full p-3 border rounded" placeholder="What's the issue?" rows={3} value={form.issue} onChange={e => setForm({...form, issue: e.target.value})} />
          <select className="w-full p-3 border rounded" value={form.urgency} onChange={e => setForm({...form, urgency: e.target.value})}>
            <option value="normal">Normal</option>
            <option value="urgent">Urgent (no cooling)</option>
            <option value="emergency">Emergency</option>
          </select>
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded font-semibold hover:bg-blue-700">Request Service</button>
        </form>
        <p className="text-xs text-center text-gray-500 mt-4">Serving high-demand markets: NJ, AZ, FL, TX & more.</p>
      </div>
    </div>
  );
}
