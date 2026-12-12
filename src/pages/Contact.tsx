import { useState, type FormEvent } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  return (
    <section>
      <h1>Hafa samband</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="name">Nafn</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="email">Netfang</label>
        <input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="subject">Efni</label>
        <select id="subject" value={subject} onChange={(e) => setSubject(e.target.value)}>
          <option value="">Veldu...</option>
          <option value="almennt">Almenn fyrirspurn</option>
          <option value="bokanir">Bókanir</option>
          <option value="fyrirtaeki">Fyrirtækjaþjónusta</option>
        </select>

        <label htmlFor="message">Skilaboð</label>
        <textarea id="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />

        <button type="submit">Senda</button>
      </form>
    </section>
  );
}
