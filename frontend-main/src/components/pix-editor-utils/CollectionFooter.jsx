import { useState } from 'react';
import { Shield, Calendar } from 'lucide-react';

export default function CollectionFooter({ collection, onUpdateSecurity, onUpdateSchedule }) {
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [securityGroup, setSecurityGroup] = useState(collection.security || 'public');
  const [scheduleDate, setScheduleDate] = useState(collection.schedule || '');

  const handleSecurityChange = (group) => {
    setSecurityGroup(group);
    onUpdateSecurity?.(collection.id, group);
    setShowSecurityModal(false);
  };

  const handleScheduleChange = () => {
    onUpdateSchedule?.(collection.id, scheduleDate);
    setShowScheduleModal(false);
  };

  return (
    <div className="flex items-center justify-between px-4 py-2 border-t border-gray-200 bg-white">
      <div className="flex gap-2">
        <button
          onClick={() => setShowSecurityModal(true)}
          className="text-gray-500 hover:text-gray-700 transition-colors rounded-full p-1"
          title="Security Groups"
        >
          <Shield size={16} />
        </button>
        <button
          onClick={() => setShowScheduleModal(true)}
          className="text-gray-500 hover:text-gray-700 transition-colors rounded-full p-1"
          title="Schedule"
        >
          <Calendar size={16} />
        </button>
      </div>
      {showSecurityModal && (
        <div className="absolute z-20 bg-white rounded-lg shadow-lg p-4 w-48 top-10 left-4 border border-gray-200">
          <h3 className="text-sm font-medium mb-2">Security Settings</h3>
          <button
            onClick={() => handleSecurityChange('public')}
            className={`block w-full text-left px-2 py-1 text-sm ${
              securityGroup === 'public' ? 'bg-gray-100' : 'hover:bg-gray-100'
            }`}
          >
            Public
          </button>
          <button
            onClick={() => handleSecurityChange('private')}
            className={`block w-full text-left px-2 py-1 text-sm ${
              securityGroup === 'private' ? 'bg-gray-100' : 'hover:bg-gray-100'
            }`}
          >
            Private
          </button>
          <button
            onClick={() => handleSecurityChange('group')}
            className={`block w-full text-left px-2 py-1 text-sm ${
              securityGroup === 'group' ? 'bg-gray-100' : 'hover:bg-gray-100'
            }`}
          >
            Specific Group
          </button>
          <button
            onClick={() => setShowSecurityModal(false)}
            className="block w-full text-left px-2 py-1 text-sm text-red-500 hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      )}
      {showScheduleModal && (
        <div className="absolute z-20 bg-white rounded-lg shadow-lg p-4 w-48 top-10 left-4 border border-gray-200">
          <h3 className="text-sm font-medium mb-2">Schedule Content</h3>
          <input
            type="datetime-local"
            value={scheduleDate}
            onChange={(e) => setScheduleDate(e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
          />
          <div className="flex gap-2 mt-3">
            <button
              onClick={handleScheduleChange}
              className="flex-1 bg-yellow-400 text-black rounded px-2 py-1 text-sm hover:bg-yellow-500"
            >
              Save
            </button>
            <button
              onClick={() => setShowScheduleModal(false)}
              className="flex-1 text-red-500 rounded px-2 py-1 text-sm hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      <div className="flex items-center gap-2">
        {collection.type !== 'pix-video' && (
          <svg
            width="14"
            height="9"
            viewBox="0 0 14 9"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            <path
              d="M12.8332 1.5L6.99984 7.33333L1.1665 1.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}