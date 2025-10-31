import ContactInfo from '../ContactInfo';
import type { Job } from '../../../../shared/types';

interface JobCardContactProps {
  contactInfo: NonNullable<Job['contactInfo']>;
}

const JobCardContact: React.FC<JobCardContactProps> = ({ contactInfo }) => (
  <div>
    <h3 className="text-sm font-semibold text-text-primary mb-2">Contact Information</h3>
    <ContactInfo email={contactInfo.email} website={contactInfo.website} />
  </div>
);

export default JobCardContact;
