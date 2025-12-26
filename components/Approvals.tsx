
import React, { useState, useEffect } from 'react';
import { dbService } from '../services/mockDb';
import { Timesheet, TimesheetStatus } from '../types';

export const Approvals: React.FC = () => {
  const [timesheets, setTimesheets] = useState<Timesheet[]>([]);

  useEffect(() => {
    setTimesheets(dbService.getTimesheets());
  }, []);

  const handleProcess = async (id: number, approved: boolean) => {
    const jsonInput = JSON.stringify({
      timesheetId: id,
      isApproved: approved
    });

    const res = await dbService.approveTimesheet(jsonInput);
    if (res.success) {
      setTimesheets(dbService.getTimesheets());
    }
  };

  const pending = timesheets.filter(t => t.status === TimesheetStatus.SUBMITTED);
  const history = timesheets.filter(t => t.status !== TimesheetStatus.SUBMITTED);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800">Pending Approvals ({pending.length})</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pending.map((t) => (
            <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm font-bold text-slate-800">{t.candidateName}</p>
                    <p className="text-xs text-slate-500">Log Date: {new Date(t.workDate).toLocaleDateString()}</p>
                  </div>
                  <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-lg font-bold">
                    {t.hoursWorked}h
                  </div>
                </div>
                <p className="text-sm text-slate-600 mb-6 bg-slate-50 p-3 rounded italic border-l-2 border-slate-200">
                  "{t.description}"
                </p>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => handleProcess(t.id, true)}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors shadow-sm"
                >
                  Approve
                </button>
                <button 
                  onClick={() => handleProcess(t.id, false)}
                  className="flex-1 bg-white border border-red-200 text-red-600 py-2 rounded-lg text-sm font-semibold hover:bg-red-50 transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>
          ))}
          {pending.length === 0 && (
            <div className="md:col-span-2 bg-slate-50 border border-dashed border-slate-200 rounded-xl py-12 text-center text-slate-400">
              No pending timesheets for review.
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4 pt-8 border-t border-slate-200">
        <h3 className="text-lg font-bold text-slate-800">Processing History</h3>
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 text-[10px] tracking-wider font-bold uppercase">
              <tr>
                <th className="px-6 py-4">Resource</th>
                <th className="px-6 py-4">Work Date</th>
                <th className="px-6 py-4">Hours</th>
                <th className="px-6 py-4">Outcome</th>
                <th className="px-6 py-4 text-right">Processed On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {history.slice().reverse().map((t) => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-700">{t.candidateName}</td>
                  <td className="px-6 py-4 text-slate-600">{new Date(t.workDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-bold text-slate-800">{t.hoursWorked}h</td>
                  <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                       t.status === TimesheetStatus.APPROVED ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                     }`}>
                       {t.status}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right text-slate-400 text-xs">
                    {t.approvedDate ? new Date(t.approvedDate).toLocaleString() : '-'}
                  </td>
                </tr>
              ))}
              {history.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-400">No processing history recorded.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
