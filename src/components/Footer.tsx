import { openingHours } from "../openingHours";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <p>Matarvegur 12, 101 Reykjavík</p>
        <p>Sími: 555-4321</p>
        <p>info@nordicbites.is</p>
      </div>
      <div>
        {openingHours.map((o) => (
          <p key={o.days}>
            {o.days} {o.hours}
          </p>
        ))}
      </div>
    </footer>
  );
}
