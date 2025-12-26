
import React, { useMemo } from 'react';
import { dbService } from '../services/mockDb';
import { TimesheetStatus } from '../types';

export const Dashboard: React.FC = () => {
  const jobs = dbService.getJobOrders();
  const assignments = dbService.getAssignments();
  const timesheets = dbService.getTimesheets();

  const stats = useMemo(() => [
    { label: 'Active Jobs', value: jobs.filter(j => j.status === 'Open').length, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Assignments', value: assignments.length, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Pending Approvals', value: timesheets.filter(t => t.status === TimesheetStatus.SUBMITTED).length, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Total Payroll Ready', value: timesheets.filter(t => t.status === TimesheetStatus.APPROVED).length, color: 'text-purple-600', bg: 'bg-purple-50' },
  ], [jobs, assignments, timesheets]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm font-medium text-slate-500 mb-2">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className={`text-3xl font-bold ${stat.color}`}>{stat.value}</h3>
              <div className={`${stat.bg} p-2 rounded-lg`}>
                 <svg className={`w-5 h-5 ${stat.color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                 </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Recent Assignments</h3>
            <button className="text-sm text-blue-600 hover:underline">View all</button>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider font-bold">
              <tr>
                <th className="px-6 py-4">Candidate</th>
                <th className="px-6 py-4">Job Title</th>
                <th className="px-6 py-4">Start Date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assignments.slice(-5).reverse().map((a) => (
                <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-700">{a.candidateName}</td>
                  <td className="px-6 py-4 text-slate-600">{a.jobTitle}</td>
                  <td className="px-6 py-4 text-slate-600">{new Date(a.startDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                      {a.assignmentStatus}
                    </span>
                  </td>
                </tr>
              ))}
              {assignments.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-10 text-center text-slate-400">No assignments found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-semibold text-slate-800 mb-6">Workflow Progress</h3>
          <div className="space-y-6">
            <div className="relative pl-8 pb-6 border-l-2 border-slate-100">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-600 border-4 border-white"></div>
              <p className="text-sm font-semibold text-slate-800">Job Order Creation</p>
              <p className="text-xs text-slate-500 mt-1">Define project needs and budget</p>
            </div>
            <div className="relative pl-8 pb-6 border-l-2 border-slate-100">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-400 border-4 border-white"></div>
              <p className="text-sm font-semibold text-slate-800">Candidate Assignment</p>
              <p className="text-xs text-slate-500 mt-1">Match skills and deploy resources</p>
            </div>
            <div className="relative pl-8">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-slate-300 border-4 border-white"></div>
              <p className="text-sm font-semibold text-slate-800">Payroll Processing</p>
              <p className="text-xs text-slate-500 mt-1">Verify timesheets and execute payment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
