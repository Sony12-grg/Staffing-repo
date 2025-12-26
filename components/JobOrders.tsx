
import React, { useState, useEffect } from 'react';
import { dbService } from '../services/mockDb';
import { JobOrder, Client } from '../types';

export const JobOrders: React.FC = () => {
  const [jobs, setJobs] = useState<JobOrder[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    clientId: '',
    jobTitle: '',
    requiredSkills: '',
    jobLocation: '',
    payRate: '',
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    setJobs(dbService.getJobOrders());
    setClients(dbService.getClients());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const jsonInput = JSON.stringify({
      ...formData,
      clientId: parseInt(formData.clientId),
      payRate: parseFloat(formData.payRate),
      requiredSkills: formData.requiredSkills.split(',').map(s => s.trim())
    });
    
    const response = await dbService.createJobOrder(jsonInput);
    if (response.success) {
      setJobs(dbService.getJobOrders());
      setShowForm(false);
      setFormData({
        clientId: '',
        jobTitle: '',
        requiredSkills: '',
        jobLocation: '',
        payRate: '',
        startDate: '',
        endDate: '',
      });
    } else {
      alert(response.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Job Inventory</h2>
          <p className="text-sm text-slate-500">Manage all open and filled positions.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm"
        >
          {showForm ? 'Cancel' : 'Create New Job Order'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-lg animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="text-lg font-semibold text-slate-800 mb-6">New Job Order Details</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Client</label>
              <select 
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.clientId}
                onChange={(e) => setFormData({...formData, clientId: e.target.value})}
              >
                <option value="">Select a Client</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Job Title</label>
              <input 
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="e.g. Senior Backend Engineer"
                value={formData.jobTitle}
                onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Skills (Comma separated)</label>
              <input 
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="React, TypeScript, SQL"
                value={formData.requiredSkills}
                onChange={(e) => setFormData({...formData, requiredSkills: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Location</label>
              <input 
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Remote, NYC, London"
                value={formData.jobLocation}
                onChange={(e) => setFormData({...formData, jobLocation: e.target.value})}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Pay Rate ($/hr)</label>
              <input 
                type="number"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="85"
                value={formData.payRate}
                onChange={(e) => setFormData({...formData, payRate: e.target.value})}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">Start Date</label>
                <input 
                  type="date"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">End Date</label>
                <input 
                  type="date"
                  required
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                />
              </div>
            </div>
            <div className="md:col-span-2 pt-4">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md">
                Generate Stored Procedure Call & Save
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-wider font-bold">
            <tr>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4">Job Title</th>
              <th className="px-6 py-4">Location</th>
              <th className="px-6 py-4">Rate</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Skills</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-slate-50 group">
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-800">{job.clientName}</div>
                  <div className="text-xs text-slate-400">ID: JO-{job.id}</div>
                </td>
                <td className="px-6 py-4 font-medium text-slate-700">{job.jobTitle}</td>
                <td className="px-6 py-4 text-slate-600">{job.jobLocation}</td>
                <td className="px-6 py-4 font-mono font-bold text-blue-600">${job.payRate}/hr</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    job.status === 'Open' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'
                  }`}>
                    {job.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {job.requiredSkills.map(skill => (
                      <span key={skill} className="bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded text-[10px] border border-slate-200">
                        {skill}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-400">No job orders found. Create your first one above.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
