import type { Job } from '../../../../shared/types';
import useConfirm from '../../../../shared/hooks/useConfirm';
import { formatStatus } from '../../../../shared/utils/jobUtils';
import JobCardSection from './JobCardSection';
import Select from '../../../../shared/ui/Select';
import Button from '../../../../shared/ui/Button';

interface ActionBarProps {
  job: Job;
  onStatusChange: (jobId: string, status: Job['status']) => void;
  onDelete: (jobId: string) => void;
}

const ActionBar: React.FC<ActionBarProps> = ({ job, onStatusChange, onDelete }) => {
  const confirm = useConfirm();
  const statusOptions: Job['status'][] = [
    'new',
    'reviewing',
    'applied',
    'interview_scheduled',
    'interviewed',
    'awaiting_response',
    'offer_received',
    'rejected',
    'withdrawn',
  ];

  return (
    <JobCardSection title="Update Status">
      <div className="flex items-center gap-4">
        <Select
          value={job.status}
          onChange={e => onStatusChange(job.id, e.target.value as Job['status'])}
        >
          {statusOptions.map(status => (
            <option key={status} value={status}>
              {formatStatus(status)}
            </option>
          ))}
        </Select>
        <Button
          variant="danger"
          onClick={() =>
            confirm(`Are you sure you want to delete the job: "${job.title}"?`, () =>
              onDelete(job.id)
            )
          }
        >
          Delete
        </Button>
      </div>
    </JobCardSection>
  );
};

export default ActionBar;
