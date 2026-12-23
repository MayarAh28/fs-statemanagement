import { createContext, useRef, useState } from "react";

const NotificationContext = createContext();

export default NotificationContext;

export const NotificationContextProvider = (props) => {
  const [notification, setNotification] = useState("");

  const timeoutRef = useRef(null);

  const handleSetNotification = (message) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setNotification(message);

    timeoutRef.current = setTimeout(() => {
      setNotification("");
      timeoutRef.current = null;
    }, 5000);
  };
  return (
    <NotificationContext.Provider
      value={{ notification, handleSetNotification }}
    >
      {props.children}
    </NotificationContext.Provider>
  );
};
