import { useEffect } from "react";
import { useNotification, useNotificationActions } from "../notification-store";

const style = {
  border: "solid",
  padding: 10,
  borderWidth: 1,
  marginBottom: 10,
};

const Notification = () => {
  const notification = useNotification();
  const { clearNotification } = useNotificationActions();

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      clearNotification();
    }, 5000);

    return () => clearTimeout(timer);
  }, [notification, clearNotification]);

  if (!notification) return null;

  return (
    <div style={style} data-testid="notification">
      {notification}
    </div>
  );
};

export default Notification;
