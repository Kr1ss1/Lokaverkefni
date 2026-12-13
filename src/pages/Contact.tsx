import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import Button from "../components/Button";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  function validate() {
    const newErrors: FormErrors = {};
    if (!name.trim()) newErrors.name = "Nafn vantar";
    if (!email.trim()) {
      newErrors.email = "Netfang vantar";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Netfang er ekki gilt";
    }
    if (!subject) newErrors.subject = "Veldu efni";
    if (!message.trim()) {
      newErrors.message = "Skilaboð vantar";
    } else if (message.trim().length < 10) {
      newErrors.message = "Skilaboð þurfa að vera minnst 10 stafir";
    }
    return newErrors;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSent(false);
      return;
    }

    toast.success("Takk fyrir! Skilaboðin þín hafa verið send.");
    setSent(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <section>
      <h1>Hafa samband</h1>
      {sent && (
        <p className="success" role="status">
          Takk fyrir! Við svörum þér eins fljótt og við getum.
        </p>
      )}
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Nafn</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="email">Netfang</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="subject">Efni</label>
          <select id="subject" value={subject} onChange={(e) => setSubject(e.target.value)} aria-invalid={!!errors.subject}>
            <option value="">Veldu...</option>
            <option value="almennt">Almenn fyrirspurn</option>
            <option value="bokanir">Bókanir</option>
            <option value="fyrirtaeki">Fyrirtækjaþjónusta</option>
          </select>
          {errors.subject && <p className="error">{errors.subject}</p>}
        </div>

        <div className="field">
          <label htmlFor="message">Skilaboð</label>
          <textarea id="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!errors.message} />
          {errors.message && <p className="error">{errors.message}</p>}
        </div>

        <Button type="submit">Senda</Button>
      </form>
    </section>
  );
}
