import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { getOpenStatus } from "../openingHours";

export default function OpenNow() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const status = getOpenStatus(now);

  return (
    <p className={`open-now ${status.isOpen ? "open" : "closed"}`}>
      <Clock size={16} aria-hidden="true" />
      {status.text}
    </p>
  );
}
