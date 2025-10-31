import { useJobContext } from '../context/JobContext';
import JobList from '../features/jobs/components/JobList/JobList';
import JobCard from '../features/jobs/components/JobCard/JobCard';
import { ConnectionError } from '../shared/ui/ConnectionError';
import ErrorBoundary from '../shared/ui/ErrorBoundary';
import { Briefcase } from 'lucide-react';

const JobListPage: React.FC = () => {
  const {
    jobs,
    selectedJob,
    handleSelectJob,
    loading,
    error,
    handleStatusChange,
    handleUpdateNote,
    handleDeleteJob,
  } = useJobContext();

  if (error)
    return (
      <ConnectionError
        message={error}
        suggestion="Make sure the backend server is running on port 3001"
      />
    );

  return (
    <div className="flex">
      <div className="w-1/3 border-r border-border-primary overflow-y-auto">
        <ErrorBoundary
          fallback={
            <ConnectionError message="Failed to load jobs" suggestion="Please refresh the page" />
          }
        >
          <JobList
            jobs={jobs}
            onSelectJob={handleSelectJob}
            selectedJobId={selectedJob?.id}
            loading={loading}
          />
        </ErrorBoundary>
      </div>
      <div className="flex-1 p-6 overflow-y-auto">
        {selectedJob ? (
          <ErrorBoundary
            fallback={
              <ConnectionError
                message="Failed to load job details"
                suggestion="Please try again later"
              />
            }
          >
            <JobCard
              job={selectedJob}
              onStatusChange={handleStatusChange}
              onUpdateNote={handleUpdateNote}
              onDelete={handleDeleteJob}
            />
          </ErrorBoundary>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Briefcase className="w-16 h-16 mx-auto text-border-primary mb-4" />
              <h2 className="text-xl font-semibold text-text-primary">Select a Job</h2>
              <p className="text-text-secondary mt-2">
                Choose a job from the list to view its details.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobListPage;
