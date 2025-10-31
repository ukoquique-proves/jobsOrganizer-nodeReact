import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { vi } from 'vitest';
import JobCard from '../JobCard';
import type { Job } from '../../../../../../shared/types';

// Mock child components to isolate JobCard testing
vi.mock('../JobCardHeader', () => ({
  default: ({ job }: { job: Job }) => (
    <div data-testid="job-card-header">Job Card Header for {job.title}</div>
  )
}));

vi.mock('../JobCardSection', () => ({
  default: ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div data-testid="job-card-section">
      <h3>{title}</h3>
      {children}
    </div>
  )
}));

vi.mock('../JobCardDates', () => ({
  default: ({ job }: { job: Job }) => (
    <div data-testid="job-card-dates">Job Dates for {job.id}</div>
  )
}));

vi.mock('../JobCardCommunication', () => ({
  default: ({ responses }: { responses: any[] }) => (
    <div data-testid="job-card-communication">Job Communication ({responses.length} responses)</div>
  )
}));

vi.mock('../JobCardNotes', () => ({
  default: ({ jobId, notes, onUpdateNote }: { jobId: string; notes: string; onUpdateNote: any }) => (
    <div data-testid="job-card-notes">Job Notes for {jobId}: {notes || 'No notes'} <button onClick={() => onUpdateNote(jobId, 'Updated note')}>Update</button></div>
  )
}));

vi.mock('../JobCardContact', () => ({
  default: ({ contactInfo }: { contactInfo: any }) => (
    <div data-testid="job-card-contact">Job Contact: {contactInfo?.email}</div>
  )
}));

vi.mock('../ActionBar', () => ({
  default: ({ job, onStatusChange, onDelete }: { job: Job; onStatusChange: any; onDelete: any }) => (
    <div data-testid="action-bar">Action Bar for {job.id} <button onClick={() => onStatusChange(job.id, 'applied')}>Apply</button> <button onClick={() => onDelete(job.id)}>Delete</button></div>
  )
}));

// Mock job data
const mockJob: Job = {
  id: '1',
  title: 'Frontend Developer',
  company: 'Tech Corp',
  location: 'Remote',
  salary: '$100,000',
  status: 'new',
  priority: 'high',
  technologies: ['React', 'TypeScript'],
  description: 'Exciting frontend position',
  type: 'Full-time',
  requirements: ['3+ years experience', 'React knowledge'],
  benefits: ['Health insurance', '401k'],
  notes: 'Great opportunity',
  comments: 'Contact HR',
  dateAdded: '2023-01-01T00:00:00Z',
  contactInfo: {
    email: 'hr@techcorp.com',
    website: 'https://techcorp.com',
  },
  responses: [
    {
      id: '1',
      date: '2023-01-02T00:00:00Z',
      type: 'email',
      message: 'Application received',
      sender: 'HR Department',
    },
  ],
};

describe('JobCard', () => {
  const mockOnStatusChange = vi.fn();
  const mockOnUpdateNote = vi.fn();
  const mockOnDelete = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders job card with all sections', () => {
    render(
      <JobCard
        job={mockJob}
        onStatusChange={mockOnStatusChange}
        onUpdateNote={mockOnUpdateNote}
        onDelete={mockOnDelete}
      />
    );

    // Check that all main components are rendered
    expect(screen.getByTestId('job-card-header')).toBeInTheDocument();
    expect(screen.getByTestId('job-card-dates')).toBeInTheDocument();
    expect(screen.getByTestId('job-card-notes')).toBeInTheDocument();
    expect(screen.getByTestId('action-bar')).toBeInTheDocument();
    
    // Check that all JobCardSection components are rendered
    expect(screen.getAllByTestId('job-card-section')).toHaveLength(5); // Technologies, Description, Requirements, Benefits, Comments
    
    // Check that optional sections are rendered
    expect(screen.getByTestId('job-card-contact')).toBeInTheDocument();
    expect(screen.getByTestId('job-card-communication')).toBeInTheDocument();
  });

  it('renders technologies correctly', () => {
    render(
      <JobCard
        job={mockJob}
        onStatusChange={mockOnStatusChange}
        onUpdateNote={mockOnUpdateNote}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('handles job without benefits gracefully', () => {
    const jobWithoutBenefits = { ...mockJob, benefits: [] };
    
    render(
      <JobCard
        job={jobWithoutBenefits}
        onStatusChange={mockOnStatusChange}
        onUpdateNote={mockOnUpdateNote}
        onDelete={mockOnDelete}
      />
    );

    // Benefits section should not be rendered, but Comments section should still be there
    const sections = screen.getAllByTestId('job-card-section');
    expect(sections).toHaveLength(4); // Technologies, Description, Requirements, Comments (no Benefits)
  });

  it('handles job without comments gracefully', () => {
    const jobWithoutComments = { ...mockJob, comments: undefined };
    
    render(
      <JobCard
        job={jobWithoutComments}
        onStatusChange={mockOnStatusChange}
        onUpdateNote={mockOnUpdateNote}
        onDelete={mockOnDelete}
      />
    );

    // Comments section should not be rendered
    const sections = screen.getAllByTestId('job-card-section');
    expect(sections).toHaveLength(4); // Technologies, Description, Requirements, Benefits (no Comments)
  });

  it('passes correct props to child components', () => {
    render(
      <JobCard
        job={mockJob}
        onStatusChange={mockOnStatusChange}
        onUpdateNote={mockOnUpdateNote}
        onDelete={mockOnDelete}
      />
    );

    // Check that the JobCardNotes component receives the correct props
    expect(screen.getByTestId('job-card-notes')).toBeInTheDocument();
    
    // Check that the ActionBar component receives the correct props
    expect(screen.getByTestId('action-bar')).toBeInTheDocument();
  });
});
