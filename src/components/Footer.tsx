import { openingHours } from "../openingHours";
import OpenNow from "./OpenNow";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>Nordic Bites</h2>
        <p>Matarvegur 12, 101 Reykjavík</p>
        <p>Sími: <a href="tel:5554321">555-4321</a></p>
        <p><a href="mailto:info@nordicbites.is">info@nordicbites.is</a></p>
      </div>
      <div>
        <h2>Opnunartímar</h2>
        {openingHours.map((o) => (
          <p key={o.days}>
            {o.days} {o.hours}
          </p>
        ))}
        <OpenNow />
      </div>
    </footer>
  );
}
