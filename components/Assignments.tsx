
import React, { useState, useEffect } from 'react';
import { dbService } from '../services/mockDb';
import { JobOrder, Candidate, JobAssignment } from '../types';

export const Assignments: React.FC = () => {
  const [jobs, setJobs] = useState<JobOrder[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [assignments, setAssignments] = useState<JobAssignment[]>([]);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [selectedCandId, setSelectedCandId] = useState('');

  useEffect(() => {
    setJobs(dbService.getJobOrders().filter(j => j.status === 'Open'));
    setCandidates(dbService.getCandidates());
    setAssignments(dbService.getAssignments());
  }, []);

  const handleAssign = async () => {
    if (!selectedJobId || !selectedCandId) return;
    
    const jsonInput = JSON.stringify({
      jobOrderId: parseInt(selectedJobId),
      candidateId: parseInt(selectedCandId)
    });

    const response = await dbService.assignCandidate(jsonInput);
    if (response.success) {
      setAssignments(dbService.getAssignments());
      setJobs(dbService.getJobOrders().filter(j => j.status === 'Open'));
      setSelectedJobId('');
      setSelectedCandId('');
      alert('Candidate Successfully Assigned via Stored Procedure!');
    } else {
      alert(response.message);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
          New Candidate Assignment
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase">Open Job Order</label>
            <select 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
            >
              <option value="">Select Position</option>
              {jobs.map(j => <option key={j.id} value={j.id}>{j.jobTitle} - {j.clientName}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase">Available Candidate</label>
            <select 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={selectedCandId}
              onChange={(e) => setSelectedCandId(e.target.value)}
            >
              <option value="">Select Professional</option>
              {candidates.map(c => <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>)}
            </select>
          </div>
          <button 
            onClick={handleAssign}
            disabled={!selectedJobId || !selectedCandId}
            className="bg-blue-600 text-white py-2.5 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md disabled:bg-slate-300 disabled:shadow-none"
          >
            Assign Resource
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-semibold text-slate-800">Deployment History</h3>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase text-[10px] tracking-wider font-bold">
            <tr>
              <th className="px-6 py-4">Assignment ID</th>
              <th className="px-6 py-4">Resource</th>
              <th className="px-6 py-4">Job Mapping</th>
              <th className="px-6 py-4">Timeline</th>
              <th className="px-6 py-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {assignments.slice().reverse().map((as) => (
              <tr key={as.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-mono text-xs text-slate-400">ASM-{as.id.toString().padStart(4, '0')}</td>
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-800">{as.candidateName}</div>
                </td>
                <td className="px-6 py-4">
                   <div className="text-slate-700 font-medium">{as.jobTitle}</div>
                   <div className="text-xs text-slate-400">JO-{as.jobOrderId}</div>
                </td>
                <td className="px-6 py-4 text-slate-600">
                  {new Date(as.startDate).toLocaleDateString()} - {new Date(as.endDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                    {as.assignmentStatus}
                  </span>
                </td>
              </tr>
            ))}
            {assignments.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">No active assignments recorded.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
