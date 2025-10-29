import { Calendar, Lock, BarChart2, MoreHorizontal, Trash2 } from 'lucide-react';
import SecurityGroups from '../CollectionsArea/SecurityGroups';
import ScheduleComponent from '../CollectionsArea/pixScheduleComponent';
import LayoutSelector from '../CollectionsArea/LayoutSelector';

export default function ComponentDesign({
  collection,
  index,
  onDelete,
  renderContent,
  securityGroupIds,
  setSecurityGroupIds,
  scheduleEnabled,
  setScheduleEnabled,
  layout,
  setLayout
}) {
  // Fallback for selectedContent
  const selectedContent = collection.selectedContent || { imagePath: '/assets/default-icon.svg', name: 'Unknown Content' };

  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="cursor-move">
            <MoreHorizontal size={20} className="text-gray-400" />
          </div>
          <div className="flex items-center gap-2">
            <img
              src={selectedContent.imagePath}
              alt={selectedContent.name}
              className="w-8 h-8 rounded-full"
            />
            <span className="text-sm font-medium">{selectedContent.name}</span>
          </div>
        </div>
        <button
          onClick={onDelete}
          className="text-gray-400 hover:text-red-600 transition-colors duration-300"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {/* Middle: Content Rendering */}
      <div className="p-4">
        {renderContent()}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center gap-3">
          {/* Schedule Toggle */}
          <div className="flex items-center gap-1">
            <Calendar size={16} className="text-gray-500" />
            <div className="relative inline-block align-middle select-none">
              <input
                type="checkbox"
                className="opacity-0 absolute w-0 h-0"
                id={`schedule-toggle-${index}`}
                checked={scheduleEnabled}
                onChange={() => setScheduleEnabled(!scheduleEnabled)}
              />
              <label
                htmlFor={`schedule-toggle-${index}`}
                className="rounded-full cursor-pointer transition-colors duration-300 flex items-center px-1"
                style={{
                  width: '40px',
                  height: '24px',
                  background: scheduleEnabled ? '#605BFF' : 'rgb(212,212,216)',
                }}
              >
                <span
                  className={`h-4 w-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${scheduleEnabled ? 'translate-x-4' : 'translate-x-0'}`}
                ></span>
              </label>
            </div>
          </div>
          {/* Security Groups */}
          <div className="flex items-center gap-1">
            <Lock size={16} className="text-gray-500" />
            <SecurityGroups
              securityGroupIds={securityGroupIds}
              setSecurityGroupIds={setSecurityGroupIds}
            />
          </div>
          {/* Layout Selector */}
          <div className="flex items-center gap-1">
            <BarChart2 size={16} className="text-gray-500" />
            <LayoutSelector layout={layout} setLayout={setLayout} />
          </div>
        </div>
      </div>

      {/* Schedule Component (conditionally rendered) */}
      {scheduleEnabled && (
        <div className="p-4 border-t border-gray-200">
          <ScheduleComponent />
        </div>
      )}
    </div>
  );
}