import React from 'react';
import { Mail, Globe } from 'lucide-react';

interface ContactInfoProps {
  email?: string | null;
  website?: string | null;
}

const ContactInfo: React.FC<ContactInfoProps> = ({ email, website }) => (
  <div className="space-y-1">
    {email && (
      <div className="flex items-center space-x-2 text-text-secondary">
        <Mail className="w-4 h-4" />
        <a href={`mailto:${email}`} className="text-accent hover:underline">
          {email}
        </a>
      </div>
    )}
    <div className="flex items-center space-x-2 text-text-secondary">
      <Globe className="w-4 h-4" />
      {website ? (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          Company Website
        </a>
      ) : (
        <span className="text-text-secondary">No web site provided</span>
      )}
    </div>
  </div>
);

export default ContactInfo;
