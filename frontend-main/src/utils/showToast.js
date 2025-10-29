import { addToast } from "@heroui/react";

const showToast = ({ title, description, color = "default", shouldShowTimeoutProgress = true, timeout = 3000 }) => {
  let variant = "solid";
  let backgroundColor = "#000000";
  let textColor = "#FFFFFF";

  switch (color) {
    case "danger":
      backgroundColor = "#F15A47";
      break;
    case "success":
      backgroundColor = "#17C964";
      break;
    case "warning":
      backgroundColor = "#F5A623";
      textColor = "#000000";
      break;
    case "default":
    default:
      backgroundColor = "#006FEE";
      break;
  }

  addToast({
    title: title,
    description: description,
    color: color,
    variant: variant,
    style: {
      backgroundColor: backgroundColor,
      color: textColor,
    },
    shouldShowTimeoutProgress: shouldShowTimeoutProgress,
    timeout: timeout,
  });
};

export default showToast;