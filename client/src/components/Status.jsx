import { useEffect, useState } from "react";
import { useAuthContext } from "../contexts/AuthContext";

function Status() {
  const { message, user } = useAuthContext();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);

      const timer = setTimeout(() => {
        setVisible(false);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  if (!visible) return null;

  return (
    <div className="toast">
      <h3>{message?.text}</h3>
    </div>
  );
}

export default Status;
