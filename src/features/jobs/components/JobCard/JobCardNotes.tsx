import React, { useState, useEffect } from 'react';
import { MessageSquare, Edit } from 'lucide-react';

interface JobCardNotesProps {
  jobId: string;
  notes: string | undefined;
  onUpdateNote: (jobId: string, note: string) => void;
}

const JobCardNotes: React.FC<JobCardNotesProps> = ({ jobId, notes, onUpdateNote }) => {
  const [noteContent, setNoteContent] = useState(notes || '');

  useEffect(() => {
    setNoteContent(notes || '');
  }, [notes, jobId]);

  const handleNoteSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onUpdateNote(jobId, noteContent);
  };

  const hasExistingNote = notes && notes.trim().length > 0;

  return (
    <div>
      <h3 className="text-sm font-semibold text-text-primary mb-2">Notes</h3>
      {notes && (
        <div className="bg-yellow-900/50 border border-yellow-700 rounded-lg p-3 mb-3">
          <p className="text-sm text-yellow-200 whitespace-pre-wrap">{notes}</p>
        </div>
      )}
      <form onSubmit={handleNoteSubmit} className="flex items-start space-x-2">
        <textarea
          name="note"
          value={noteContent}
          onChange={e => setNoteContent(e.target.value)}
          placeholder={hasExistingNote ? 'Edit your note...' : 'Add a note...'}
          className="flex-1 px-3 py-2 bg-bg-primary border border-border-primary text-text-primary rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent min-h-[40px] resize-y"
          rows={3}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors flex items-center space-x-2 disabled:opacity-50"
          disabled={!noteContent.trim() || noteContent === notes}
        >
          {hasExistingNote ? <Edit className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
          <span>{hasExistingNote ? 'Update' : 'Add'}</span>
        </button>
      </form>
    </div>
  );
};

export default JobCardNotes;
