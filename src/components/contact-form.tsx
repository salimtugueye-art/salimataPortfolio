import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { validateContact, type ContactErrors, type ContactValues } from "@/lib/contact-validation";
import { useSitePreferences } from "@/lib/site-preferences";

const emptyValues: ContactValues = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const { t } = useSitePreferences();
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [complete, setComplete] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstField = Object.keys(nextErrors)[0];
      if (firstField)
        formRef.current?.querySelector<HTMLElement>(`[name="${firstField}"]`)?.focus();
      return;
    }
    setComplete(true);
  }
  if (complete)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 className="shrink-0" />
        <div>
          <h3>{t("Votre message est prêt.")}</h3>
          <p>
            {t("Les champs sont valides. Dans cette maquette, aucun message n’est envoyé et aucune information n’est enregistrée.")}
          </p>
          <Button variant="link" className="mt-4 px-0" onClick={() => setComplete(false)}>
            {t("Revenir à mon message")} <ArrowUpRight />
          </Button>
        </div>
      </div>
    );
  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      <div className="form-grid">
        {(
          [
            ["name", "Votre nom", "Nom et prénom", "text"],
            ["email", "Adresse e-mail", "vous@exemple.fr", "email"],
            ["subject", "Sujet", "De quoi souhaitez-vous parler ?", "text"],
            [
              "message",
              "Votre message",
              "Parlez-moi de votre projet ou de votre envie d’échanger…",
              "textarea",
            ],
          ] as const
        ).map(([key, label, placeholder, type]) => (
          <div
            className={`form-field ${key === "subject" || key === "message" ? "full" : ""}`}
            key={key}
          >
            <label htmlFor={`contact-${key}`}>
              {t(label)} <span aria-label={t("obligatoire")}>*</span>
            </label>
            {type === "textarea" ? (
              <Textarea
                id={`contact-${key}`}
                name={key}
                required
                className="form-control"
                placeholder={t(placeholder)}
                value={values[key]}
                onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                aria-invalid={Boolean(errors[key])}
                aria-describedby={errors[key] ? `error-${key}` : undefined}
              />
            ) : (
              <Input
                id={`contact-${key}`}
                name={key}
                type={type}
                required
                className="form-control"
                placeholder={placeholder}
                value={values[key]}
                autoComplete={key === "name" ? "name" : key === "email" ? "email" : "off"}
                onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                aria-invalid={Boolean(errors[key])}
                aria-describedby={errors[key] ? `error-${key}` : undefined}
              />
            )}
            {errors[key] && (
              <span className="field-error" id={`error-${key}`}>
                <CircleAlert size={13} />
                {t(errors[key])}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="form-bottom">
        <small>
          {t("* Champs obligatoires.")}
          <br />
          {t("Aucun envoi dans cette maquette.")}
        </small>
        <Button variant="portfolio" size="portfolio" type="submit">
          {t("Envoyer le message")} <ArrowUpRight />
        </Button>
      </div>
    </form>
  );
}

