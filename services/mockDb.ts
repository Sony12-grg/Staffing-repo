
import { 
  JobOrder, 
  JobAssignment, 
  Timesheet, 
  ApiResponse, 
  JobStatus, 
  AssignmentStatus, 
  TimesheetStatus,
  Candidate,
  Client
} from '../types';

/**
 * MOCK DB INITIALIZATION
 * In a real ASP.NET app, these would be calls to:
 * sp_CreateJobOrder
 * sp_AssignCandidateToJob
 * sp_SubmitTimesheet
 * sp_ApproveTimesheet
 */

const INITIAL_CLIENTS: Client[] = [
  { id: 1, name: 'TechGlobal Inc', industry: 'Technology' },
  { id: 2, name: 'MedCore Health', industry: 'Healthcare' },
  { id: 3, name: 'BuildRight Construction', industry: 'Logistics' }
];

const INITIAL_CANDIDATES: Candidate[] = [
  { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@example.com', skills: ['React', 'TypeScript'] },
  { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', skills: ['Project Management', 'Agile'] },
  { id: 3, firstName: 'Robert', lastName: 'Wilson', email: 'robert@example.com', skills: ['SQL', 'C#'] }
];

class MockStaffingService {
  private getStorage<T>(key: string): T[] {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }

  private setStorage<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  constructor() {
    if (!localStorage.getItem('clients')) this.setStorage('clients', INITIAL_CLIENTS);
    if (!localStorage.getItem('candidates')) this.setStorage('candidates', INITIAL_CANDIDATES);
  }

  // SIMULATING: sp_CreateJobOrder (Accepts JSON Input)
  async createJobOrder(jsonInput: string): Promise<ApiResponse<JobOrder>> {
    try {
      const input = JSON.parse(jsonInput);
      const jobs = this.getStorage<JobOrder>('jobOrders');
      const clients = this.getStorage<Client>('clients');
      const client = clients.find(c => c.id === input.clientId);

      const newJob: JobOrder = {
        id: jobs.length + 1,
        clientId: input.clientId,
        clientName: client?.name || 'Unknown',
        jobTitle: input.jobTitle,
        requiredSkills: Array.isArray(input.requiredSkills) ? input.requiredSkills : [],
        jobLocation: input.jobLocation,
        payRate: input.payRate,
        startDate: input.startDate,
        endDate: input.endDate,
        status: JobStatus.OPEN,
        createdDate: new Date().toISOString()
      };

      jobs.push(newJob);
      this.setStorage('jobOrders', jobs);

      return { success: true, message: 'Job Order created successfully', data: newJob };
    } catch (e) {
      return { success: false, message: 'Error processing JSON input' };
    }
  }

  // SIMULATING: sp_AssignCandidateToJob
  async assignCandidate(jsonInput: string): Promise<ApiResponse<JobAssignment>> {
    try {
      const input = JSON.parse(jsonInput);
      const assignments = this.getStorage<JobAssignment>('assignments');
      const jobs = this.getStorage<JobOrder>('jobOrders');
      const candidates = this.getStorage<Candidate>('candidates');

      // Validation
      const existing = assignments.find(a => 
        a.jobOrderId === input.jobOrderId && 
        a.candidateId === input.candidateId && 
        a.assignmentStatus === AssignmentStatus.ACTIVE
      );

      if (existing) return { success: false, message: 'Candidate already assigned to this job.' };

      const job = jobs.find(j => j.id === input.jobOrderId);
      const cand = candidates.find(c => c.id === input.candidateId);

      const newAssignment: JobAssignment = {
        id: assignments.length + 1,
        jobOrderId: input.jobOrderId,
        candidateId: input.candidateId,
        candidateName: `${cand?.firstName} ${cand?.lastName}`,
        jobTitle: job?.jobTitle,
        assignmentStatus: AssignmentStatus.ACTIVE,
        startDate: job?.startDate || '',
        endDate: job?.endDate || '',
        createdDate: new Date().toISOString()
      };

      assignments.push(newAssignment);
      this.setStorage('assignments', assignments);

      // Update Job Status to Filled
      const updatedJobs = jobs.map(j => j.id === input.jobOrderId ? { ...j, status: JobStatus.FILLED } : j);
      this.setStorage('jobOrders', updatedJobs);

      return { success: true, message: 'Candidate assigned successfully', data: newAssignment };
    } catch (e) {
      return { success: false, message: 'Assignment failed' };
    }
  }

  // SIMULATING: sp_SubmitTimesheet
  async submitTimesheet(jsonInput: string): Promise<ApiResponse<Timesheet>> {
    try {
      const input = JSON.parse(jsonInput);
      const timesheets = this.getStorage<Timesheet>('timesheets');
      const assignments = this.getStorage<JobAssignment>('assignments');
      
      const assignment = assignments.find(a => a.id === input.assignmentId);

      const newTimesheet: Timesheet = {
        id: timesheets.length + 1,
        assignmentId: input.assignmentId,
        candidateName: assignment?.candidateName,
        workDate: input.workDate,
        hoursWorked: input.hoursWorked,
        description: input.description,
        status: TimesheetStatus.SUBMITTED,
        submittedDate: new Date().toISOString()
      };

      timesheets.push(newTimesheet);
      this.setStorage('timesheets', timesheets);

      return { success: true, message: 'Timesheet submitted for approval', data: newTimesheet };
    } catch (e) {
      return { success: false, message: 'Submission failed' };
    }
  }

  // SIMULATING: sp_ApproveTimesheet
  async approveTimesheet(jsonInput: string): Promise<ApiResponse<null>> {
    try {
      const input = JSON.parse(jsonInput);
      const timesheets = this.getStorage<Timesheet>('timesheets');
      
      const updated = timesheets.map(t => {
        if (t.id === input.timesheetId) {
          return { 
            ...t, 
            status: input.isApproved ? TimesheetStatus.APPROVED : TimesheetStatus.REJECTED,
            approvedDate: new Date().toISOString()
          };
        }
        return t;
      });

      this.setStorage('timesheets', updated);
      return { success: true, message: `Timesheet ${input.isApproved ? 'Approved' : 'Rejected'}` };
    } catch (e) {
      return { success: false, message: 'Process failed' };
    }
  }

  // GETTERS for UI
  getClients() { return this.getStorage<Client>('clients'); }
  getCandidates() { return this.getStorage<Candidate>('candidates'); }
  getJobOrders() { return this.getStorage<JobOrder>('jobOrders'); }
  getAssignments() { return this.getStorage<JobAssignment>('assignments'); }
  getTimesheets() { return this.getStorage<Timesheet>('timesheets'); }
}

export const dbService = new MockStaffingService();
