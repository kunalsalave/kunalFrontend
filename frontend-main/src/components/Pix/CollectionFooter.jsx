import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import SecurityGroups from '../CollectionsArea/SecurityGroups';
import ScheduleComponent from '../CollectionsArea/pixScheduleComponent';
import { pixAPI } from '../../services/pix';
// import toast from 'react-hot-toast';
import showToast from '../../utils/showToast';

const CollectionFooter = ({ collection, onUpdateSecurity, onUpdateSchedule }) => {
  const [securityLevel, setSecurityLevel] = useState('Public');
  const [isLoading, setIsLoading] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);

  useEffect(() => {
    if (!collection?.id) return;

    const fetchSecurityInfo = async () => {
      setIsLoading(true);
      try {
        const response = collection.type === 'pix-album'
          ? await pixAPI.getAlbumById(collection.id)
          : await pixAPI.getContentSecurity(collection.id);
        if (response.success && response.data) {
          setSecurityLevel(response.data.security?.level || (response.data.securityGroupIds?.length > 0 ? 'Restricted' : 'Public'));
        } else {
          setSecurityLevel('Public');
          // toast.error('Failed to load security info');
          showToast({
            title: 'Failed to load security info',
            color: 'danger'
          })
        }
      } catch (err) {
        console.error('Error fetching security info:', err);
        // toast.error('Error loading security info');
        showToast({
          title: 'Error loading security info',
          color: 'danger'
        })
      } finally {
        setIsLoading(false);
      }
    };

    fetchSecurityInfo();
  }, [collection?.id, collection?.type]);

  const handleSecurityUpdate = async (securityGroupIds) => {
    if (!collection?.id) {
      // toast.error('No collection selected for security update');
      showToast({
        title: 'No collection selected for security update',
        color: 'danger'
      })
      return;
    }
    try {
      const response = collection.type === 'pix-album'
        ? await pixAPI.addAlbumSecurity(collection.id, securityGroupIds)
        : await pixAPI.addContentSecurity(collection.id, securityGroupIds);
      if (response.success) {
        setSecurityLevel(securityGroupIds.length > 0 ? 'Restricted' : 'Public');
        // toast.success('Security groups updated successfully');
        showToast({
          title: 'Security groups updated successfully',
          color: 'success'
        })
        setIsSecurityOpen(false); // Close modal after success
      } else {
        console.error('Failed to update security:', response.message);
        // toast.error('Failed to update security groups');
        showToast({
          title: 'Failed to update security groups',
          color: 'danger'
        })
      }
    } catch (err) {
      console.error('Error updating security:', err);
      // toast.error('Error updating security');
      showToast({
        title: 'Error updating security',
        color: 'danger'
      })
    }
  };

  const handleScheduleUpdate = async (scheduleData) => {
    if (!collection?.id) {
      // toast.error('No collection selected for schedule update');
      showToast({
        title: 'No collection selected for schedule update',
        color: 'danger'
      })
      return;
    }
    try {
      const response = await pixAPI.uploadData({
        contentType: collection.type,
        [collection.type === 'pix-album' ? 'albumId' : 'contentId']: collection.id,
        scheduled: true,
        scheduleStart: scheduleData.schedule_start,
        scheduleEnd: scheduleData.schedule_end,
      });
      if (response.success) {
        // toast.success('Schedule updated successfully');
        showToast({
          title: 'Schedule updated successfully',
          color: 'success'
        })
        setIsScheduleOpen(false); // Close modal after success
      } else {
        console.error('Failed to update schedule:', response.message);
        // toast.error('Failed to update schedule');
        showToast({
          title: "Failed to update schedule",
          color: 'danger'
        })
      }
    } catch (err) {
      console.error('Error updating schedule:', err);
      // toast.error('Error updating schedule');
      showToast({
        title: 'Error updating schedule',
        color: 'danger'
      })
    }
  };

  return (
    <div className="p-4 bg-white border-t border-gray-200 shadow-sm">
      {isLoading ? (
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
          <p className="text-sm text-gray-600">Loading...</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">Security Level: <span className="font-medium">{securityLevel}</span></div>
          </div>
          {collection?.id && (
            <div className="flex gap-4">
              <button
                onClick={() => setIsSecurityOpen(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Security
              </button>
              <button
                onClick={() => setIsScheduleOpen(true)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Schedule
              </button>
              <SecurityGroups
                isOpen={isSecurityOpen}
                onClose={() => setIsSecurityOpen(false)}
                contentId={collection.id}
                onUpdate={handleSecurityUpdate}
              />
              <ScheduleComponent
                isOpen={isScheduleOpen}
                onClose={() => setIsScheduleOpen(false)}
                contentId={collection.id}
                onUpdate={handleScheduleUpdate}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

CollectionFooter.propTypes = {
  collection: PropTypes.shape({
    id: PropTypes.string,
    type: PropTypes.string,
    securityGroupIds: PropTypes.array,
    schedule: PropTypes.string,
  }),
  onUpdateSecurity: PropTypes.func,
  onUpdateSchedule: PropTypes.func,
};

CollectionFooter.defaultProps = {
  collection: {},
  onUpdateSecurity: () => {},
  onUpdateSchedule: () => {},
};

export default CollectionFooter;