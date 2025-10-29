import { addToast } from '@heroui/toast';

const showToast = ({
  title = '',
  description = '',
  color = 'primary',
  variant = 'flat',
  radius = 'md',
  timeout = 3000,
  hideIcon = false,
  shouldShowTimeoutProgress = true,
  classNames = {},
  ...otherProps
}) => {
  addToast({
    title,
    description,
    color,
    variant,
    radius,
    timeout: Number(timeout), // Ensure timeout is a number
    hideIcon,
    shouldShowTimeoutProgress,
    classNames: {
      base: `shadow-lg ${classNames.base || ''}`,
      title: `font-semibold ${classNames.title || ''}`,
      description: `text-sm ${classNames.description || ''}`,
      closeButton: `opacity-100 ${classNames.closeButton || ''}`,
      progress: `${classNames.progress || ''}`,
    },
    ...otherProps,
    
  });
};

export default showToast;