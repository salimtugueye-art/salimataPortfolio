export type ContactValues = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Indiquez votre nom.";
  if (!values.email.trim()) errors.email = "Indiquez votre adresse e-mail.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Indiquez une adresse e-mail valide.";
  if (!values.subject.trim()) errors.subject = "Indiquez le sujet de votre message.";
  if (!values.message.trim()) errors.message = "Écrivez votre message.";
  return errors;
}
