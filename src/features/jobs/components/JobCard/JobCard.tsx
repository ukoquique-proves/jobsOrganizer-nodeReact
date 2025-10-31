import type { Job } from '../../../../shared/types';
import JobCardHeader from './JobCardHeader';
import JobCardSection from './JobCardSection';
import JobCardDates from './JobCardDates';
import JobCardCommunication from './JobCardCommunication';
import JobCardNotes from './JobCardNotes';
import JobCardContact from './JobCardContact';
import ActionBar from './ActionBar';

interface JobCardProps {
  job: Job;
  onStatusChange: (jobId: string, status: Job['status']) => void;
  onUpdateNote: (jobId: string, note: string) => void;
  onDelete: (jobId: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, onStatusChange, onUpdateNote, onDelete }) => {
  return (
    <div className="bg-bg-secondary rounded-lg shadow-lg border border-border-primary p-6 space-y-6">
      <JobCardHeader job={job} />

      <JobCardSection title="Technologies">
        <div className="flex flex-wrap gap-2">
          {job.technologies.map((tech: string, index: number) => (
            <span
              key={index}
              className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </JobCardSection>

      <JobCardSection title="Description">
        <p className="text-text-secondary leading-relaxed">{job.description}</p>
      </JobCardSection>

      <JobCardSection title="Requirements">
        <ul className="list-disc list-inside space-y-1 text-text-secondary">
          {job.requirements.map((req: string, index: number) => (
            <li key={index}>{req}</li>
          ))}
        </ul>
      </JobCardSection>

      {job.benefits && job.benefits.length > 0 && (
        <JobCardSection title="Benefits">
          <ul className="list-disc list-inside space-y-1 text-text-secondary">
            {job.benefits.map((benefit: string, index: number) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </JobCardSection>
      )}

      {job.contactInfo && <JobCardContact contactInfo={job.contactInfo} />}

      <JobCardDates job={job} />

      {job.comments && (
        <JobCardSection title="Comments">
          <p className="text-text-secondary leading-relaxed">{job.comments}</p>
        </JobCardSection>
      )}

      {job.responses.length > 0 && <JobCardCommunication responses={job.responses} />}

      <JobCardNotes key={job.id} jobId={job.id} notes={job.notes} onUpdateNote={onUpdateNote} />

      <ActionBar job={job} onStatusChange={onStatusChange} onDelete={onDelete} />
    </div>
  );
};

export default JobCard;
