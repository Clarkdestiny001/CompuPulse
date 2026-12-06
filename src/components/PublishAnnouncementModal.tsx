import { Send, ShieldCheck, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  ACADEMIC_LEVELS,
  CATEGORIES,
  DEPARTMENTS,
} from '../data/seedData';
import { PublishAnnouncementInput } from '../hooks/useCompuPulseStore';
import {
  AnnouncementCategory,
  Department,
  TargetDepartment,
  TargetLevel,
} from '../types/compupulse';

interface PublishAnnouncementModalProps {
  isOpen: boolean;
  defaultDepartment?: Department;
  onClose: () => void;
  onPublish: (input: PublishAnnouncementInput) => void;
}

const PUBLISHER_PRESETS = [
  { name: 'Head of Department', role: 'Departmental Admin' },
  { name: 'Faculty Officer', role: 'Faculty of Computing Registry' },
  { name: 'Course Adviser', role: 'Academic Advisory' },
  { name: 'Dr. E. Okafor', role: 'Course Lecturer' },
  { name: 'Class Rep', role: 'Authorised Student Representative' },
];

function getDefaultDueDateStr(): string {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function PublishAnnouncementModal({
  isOpen,
  defaultDepartment = 'Computer Science',
  onClose,
  onPublish,
}: PublishAnnouncementModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<AnnouncementCategory>('Submissions');
  const [department, setDepartment] =
    useState<TargetDepartment>(defaultDepartment);
  const [level, setLevel] = useState<TargetLevel>('All Levels');
  const [publisherName, setPublisherName] = useState('Course Adviser');
  const [publisherRole, setPublisherRole] = useState('Academic Advisory');
  const [hasDeadline, setHasDeadline] = useState(true);
  const [dueDateStr, setDueDateStr] = useState(getDefaultDueDateStr);
  const [dueTimeStr, setDueTimeStr] = useState('16:00');
  const [venue, setVenue] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDepartment(defaultDepartment);
      setError('');
    }
  }, [isOpen, defaultDepartment]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (title.trim().length < 4) {
      setError('Please enter a clear announcement title (at least 4 characters).');
      return;
    }
    if (description.trim().length < 10) {
      setError('Please provide full announcement details (at least 10 characters).');
      return;
    }
    if (publisherName.trim().length < 2) {
      setError('Please enter the authorised publisher name.');
      return;
    }

    let dueDateIso: string | null = null;
    if (hasDeadline) {
      if (!dueDateStr) {
        setError('Please select a deadline or event date.');
        return;
      }
      const parsed = new Date(`${dueDateStr}T${dueTimeStr || '16:00'}:00`);
      if (Number.isNaN(parsed.getTime())) {
        setError('Please enter a valid date and time.');
        return;
      }
      dueDateIso = parsed.toISOString();
    }

    onPublish({
      title,
      description,
      category,
      department,
      level,
      publisherName,
      publisherRole,
      dueDate: dueDateIso,
      isDeadline: hasDeadline && category !== 'Events',
      isFeatured,
      venue,
    });

    setTitle('');
    setDescription('');
    setVenue('');
    setIsFeatured(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1530]/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="publish-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-3xl border border-[#E5DCF0] shadow-xl max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-[#EFE7F7]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#EFE7F7] text-[#5B2A86] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="publish-modal-title"
                className="font-display text-base sm:text-lg font-bold text-[#1F1530]"
              >
                Publish Faculty Update
              </h2>
              <p className="text-xs text-[#5E5172]">
                Authorised Representative Demonstration
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close publish form"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-xl text-[#5E5172] hover:bg-[#EFE7F7] hover:text-[#1F1530]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-5 sm:px-6 py-4 overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-[#FFF0E8] border border-[#E8590C]/30 text-xs font-semibold text-[#E8590C]">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="pub-title"
              className="block text-xs font-bold text-[#1F1530] mb-1"
            >
              Announcement Title
            </label>
            <input
              id="pub-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., CSC 204 lab practical report due Friday"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D7CBE8] text-sm text-[#1F1530] focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
            />
          </div>

          <div>
            <label
              htmlFor="pub-desc"
              className="block text-xs font-bold text-[#1F1530] mb-1"
            >
              Full Details
            </label>
            <textarea
              id="pub-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide clear instructions, submission requirements, or venue..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D7CBE8] text-sm text-[#1F1530] focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="pub-cat"
                className="block text-xs font-bold text-[#1F1530] mb-1"
              >
                Category
              </label>
              <select
                id="pub-cat"
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as AnnouncementCategory)
                }
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#D7CBE8] text-sm text-[#1F1530] bg-white focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pub-dept"
                className="block text-xs font-bold text-[#1F1530] mb-1"
              >
                Department
              </label>
              <select
                id="pub-dept"
                value={department}
                onChange={(e) =>
                  setDepartment(e.target.value as TargetDepartment)
                }
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#D7CBE8] text-sm text-[#1F1530] bg-white focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
              >
                <option value="All Departments">All Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="pub-level"
                className="block text-xs font-bold text-[#1F1530] mb-1"
              >
                Level
              </label>
              <select
                id="pub-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as TargetLevel)}
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#D7CBE8] text-sm text-[#1F1530] bg-white focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
              >
                <option value="All Levels">All Levels</option>
                {ACADEMIC_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl} level
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-bold text-[#1F1530]">
              Authorised Publisher
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PUBLISHER_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setPublisherName(preset.name);
                    setPublisherRole(preset.role);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                    publisherName === preset.name
                      ? 'bg-[#EFE7F7] border-[#5B2A86] text-[#5B2A86]'
                      : 'bg-white border-[#E5DCF0] text-[#5E5172] hover:text-[#1F1530]'
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <input
                type="text"
                aria-label="Publisher Name"
                value={publisherName}
                onChange={(e) => setPublisherName(e.target.value)}
                placeholder="Publisher name"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D7CBE8] text-sm text-[#1F1530] focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
              />
              <input
                type="text"
                aria-label="Publisher Role"
                value={publisherRole}
                onChange={(e) => setPublisherRole(e.target.value)}
                placeholder="Role / Office"
                className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D7CBE8] text-sm text-[#1F1530] focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF8FC] border border-[#EFE7F7] p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="pub-has-deadline"
                className="text-xs font-bold text-[#1F1530]"
              >
                {category === 'Events'
                  ? 'Add Event Date to Academic Calendar'
                  : 'Attach Submission / Action Deadline'}
              </label>
              <input
                id="pub-has-deadline"
                type="checkbox"
                checked={hasDeadline}
                onChange={(e) => setHasDeadline(e.target.checked)}
                className="h-5 w-5 accent-[#5B2A86] rounded"
              />
            </div>

            {hasDeadline && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pub-date"
                    className="block text-[11px] font-semibold text-[#5E5172] mb-1"
                  >
                    Date
                  </label>
                  <input
                    id="pub-date"
                    type="date"
                    value={dueDateStr}
                    onChange={(e) => setDueDateStr(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#D7CBE8] bg-white text-sm text-[#1F1530] focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pub-time"
                    className="block text-[11px] font-semibold text-[#5E5172] mb-1"
                  >
                    Time
                  </label>
                  <input
                    id="pub-time"
                    type="time"
                    value={dueTimeStr}
                    onChange={(e) => setDueTimeStr(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#D7CBE8] bg-white text-sm text-[#1F1530] focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <input
              type="text"
              aria-label="Venue or channel (optional)"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="Venue or portal (optional)"
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D7CBE8] text-sm text-[#1F1530] focus:outline-none focus:ring-2 focus:ring-[#5B2A86]"
            />

            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#1F1530] cursor-pointer px-1">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#5B2A86] rounded"
              />
              <span>Pin as Featured in Department News</span>
            </label>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#EFE7F7]">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EFE7F7] hover:bg-[#E4D5F3] text-[#1F1530] text-sm font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#5B2A86] hover:bg-[#48206C] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Publish Update</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
