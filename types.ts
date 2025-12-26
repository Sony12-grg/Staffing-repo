
export enum JobStatus {
  OPEN = 'Open',
  FILLED = 'Filled',
  CLOSED = 'Closed'
}

export enum AssignmentStatus {
  ACTIVE = 'Active',
  COMPLETED = 'Completed',
  TERMINATED = 'Terminated'
}

export enum TimesheetStatus {
  SUBMITTED = 'Submitted',
  APPROVED = 'Approved',
  REJECTED = 'Rejected'
}

export interface Client {
  id: number;
  name: string;
  industry: string;
}

export interface JobOrder {
  id: number;
  clientId: number;
  clientName?: string;
  jobTitle: string;
  requiredSkills: string[];
  jobLocation: string;
  payRate: number;
  startDate: string;
  endDate: string;
  status: JobStatus;
  createdDate: string;
}

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  skills: string[];
}

export interface JobAssignment {
  id: number;
  jobOrderId: number;
  candidateId: number;
  candidateName?: string;
  jobTitle?: string;
  assignmentStatus: AssignmentStatus;
  startDate: string;
  endDate: string;
  createdDate: string;
}

export interface Timesheet {
  id: number;
  assignmentId: number;
  candidateName?: string;
  workDate: string;
  hoursWorked: number;
  description: string;
  status: TimesheetStatus;
  submittedDate: string;
  approvedDate?: string;
}

// API Response Wrapper
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errorCode?: string;
}
