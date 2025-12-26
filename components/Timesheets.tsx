
import React, { useState, useEffect } from 'react';
import { dbService } from '../services/mockDb';
import { JobAssignment, Timesheet, TimesheetStatus } from '../types';

export const Timesheets: React.FC = () => {
  const [assignments, setAssignments] = useState<JobAssignment[]>([]);
  const [timesheets, setTimesheets] = useState<Timesheet[]>([]);
  const [formData, setFormData] = useState({
    assignmentId: '',
    workDate: '',
    hoursWorked: '',
    description: ''
  });

  useEffect(() => {
    setAssignments(dbService.getAssignments());
    setTimesheets(dbService.getTimesheets());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const jsonInput = JSON.stringify({
      ...formData,
      assignmentId: parseInt(formData.assignmentId),
      hoursWorked: parseFloat(formData.hoursWorked)
    });

    const res = await dbService.submitTimesheet(jsonInput);
    if (res.success) {
      setTimesheets(dbService.getTimesheets());
      setFormData({ assignmentId: '', workDate: '', hoursWorked: '', description: '' });
      alert('Timesheet Submitted Successfully!');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      <div className="xl:col-span-1 space-y-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Log Hours</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Active Assignment</label>
              <select 
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.assignmentId}
                onChange={(e) => setFormData({...formData, assignmentId: e.target.value})}
              >
                <option value="">Select Assignment</option>
                {assignments.map(a => <option key={a.id} value={a.id}>{a.jobTitle} ({a.candidateName})</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Work Date</label>
              <input 
                type="date"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.workDate}
                onChange={(e) => setFormData({...formData, workDate: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Hours Worked</label>
              <input 
                type="number"
                step="0.5"
                required
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="8.0"
                value={formData.hoursWorked}
                onChange={(e) => setFormData({...formData, hoursWorked: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Description / Deliverables</label>
              <textarea 
                required
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Summary of daily activities..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>
            <button className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-all">
              Submit Log Entry
            </button>
          </form>
        </div>
      </div>

      <div className="xl:col-span-2">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-800">Your Recent Logs</h3>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] tracking-wider font-bold uppercase">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Candidate</th>
                <th className="px-6 py-4">Hours</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {timesheets.slice().reverse().map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-700 font-medium">{new Date(t.workDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-slate-600">{t.candidateName}</td>
                  <td className="px-6 py-4 text-blue-600 font-bold">{t.hoursWorked}h</td>
                  <td className="px-6 py-4 text-slate-500 italic max-w-xs truncate">{t.description}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                      t.status === TimesheetStatus.SUBMITTED ? 'bg-slate-100 text-slate-500' :
                      t.status === TimesheetStatus.APPROVED ? 'bg-green-50 text-green-600' :
                      'bg-red-50 text-red-600'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
              {timesheets.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">Log your first hours today.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
