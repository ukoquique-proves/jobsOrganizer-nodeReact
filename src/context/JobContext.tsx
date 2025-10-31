/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { Job } from '../domain/models/Job';
import { useJobsQuery, usePatchJobMutation, useDeleteJobMutation } from '../features/jobs/hooks/react-query';
import toast from 'react-hot-toast';

interface IJobContext {
  jobs: Job[];
  loading: boolean;
  error: string | null;
  selectedJob: Job | null;
  currentJobIndex: number;
  prioritizedJobs: Job[];
  handleSelectJob: (job: Job) => void;
  handleStatusChange: (jobId: string, status: Job['status']) => Promise<void>;
  handleUpdateNote: (jobId: string, note: string) => Promise<void>;
  handleDeleteJob: (jobId: string) => Promise<void>;
  navigateJob: (direction: 'prev' | 'next') => void;
  refetchJobs: () => void;
}

const JobContext = createContext<IJobContext | undefined>(undefined);

export const JobProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { data: jobs = [], isLoading: loading, error: queryError, refetch } = useJobsQuery();
  const patchJobMutation = usePatchJobMutation();
  const deleteJobMutation = useDeleteJobMutation();
  
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [currentJobIndex, setCurrentJobIndex] = useState(0);

  useEffect(() => {
    if (jobs.length > 0 && !selectedJob) {
      const highPriorityJob = jobs.find(j => j.priority === 'high');

      if (highPriorityJob) {
        setSelectedJob(highPriorityJob);
        setCurrentJobIndex(jobs.findIndex(j => j.id === highPriorityJob.id));
      } else {
        setSelectedJob(jobs[0]);
        setCurrentJobIndex(0);
      }
    }
  }, [jobs, selectedJob]);

  const handleStatusChange = async (jobId: string, status: Job['status']) => {
    try {
      const updatedJob = await patchJobMutation.mutateAsync({ id: jobId, fields: { status } });

      if (selectedJob?.id === jobId) {
        setSelectedJob(updatedJob);
      }
      toast.success(`Job status updated to ${status}`);
    } catch {
      toast.error('Failed to update job status');
    }
  };

  const handleUpdateNote = async (jobId: string, note: string) => {
    try {
      const updatedJob = await patchJobMutation.mutateAsync({ id: jobId, fields: { notes: note } });

      if (selectedJob?.id === jobId) {
        setSelectedJob(updatedJob);
      }
      toast.success('Notes updated');
    } catch {
      toast.error('Failed to update notes');
    }
  };

  const handleDeleteJob = async (jobId: string) => {
    try {
      // Find index of the job being deleted
      const deletedIndex = jobs.findIndex(j => j.id === jobId);

      await deleteJobMutation.mutateAsync(jobId);
      toast.success('Job deleted');
      if (selectedJob?.id === jobId) {
        const remainingJobs = jobs.filter(j => j.id !== jobId);

        if (remainingJobs.length > 0) {
          const newIndex = Math.min(deletedIndex, remainingJobs.length - 1);

          setSelectedJob(remainingJobs[newIndex]);
          setCurrentJobIndex(newIndex);
        } else {
          setSelectedJob(null);
          setCurrentJobIndex(-1);
        }
      }
    } catch {
      toast.error('Failed to delete job');
    }
  };

  const handleSelectJob = (job: Job) => {
    setSelectedJob(job);
    setCurrentJobIndex(jobs.findIndex(j => j.id === job.id));
  };

  const navigateJob = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'next' ? currentJobIndex + 1 : currentJobIndex - 1;

    if (newIndex >= 0 && newIndex < jobs.length) {
      setCurrentJobIndex(newIndex);
      setSelectedJob(jobs[newIndex]);
    }
  };

  const prioritizedJobs = [...jobs].sort((a, b) => {
    const priorityOrder = { high: 3, medium: 2, low: 1 };

    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });

  const value = {
    jobs,
    loading,
    error: queryError?.message || null,
    selectedJob,
    currentJobIndex,
    prioritizedJobs,
    handleSelectJob,
    handleStatusChange,
    handleUpdateNote,
    handleDeleteJob,
    navigateJob,
    refetchJobs: refetch,
  };

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
};

export const useJobContext = () => {
  const context = useContext(JobContext);

  if (context === undefined) {
    throw new Error('useJobContext must be used within a JobProvider');
  }

  return context;
};
