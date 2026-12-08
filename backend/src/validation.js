export const FIELD_LIMITS = {
  name: 100,
  contact: 150,
  subject: 150,
  message: 2000,
};

/**
 * Validates and normalizes an incoming contact form payload.
 * @param {unknown} body
 * @returns {{ ok: true, data: { name: string, contact: string, subject: string, message: string }, spam?: boolean } | { ok: false, error: string }}
 */
export function validateContactPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Ungültige Anfrage.' };
  }

  // Honeypot check: bots often fill hidden fields like "website"
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return {
      ok: true,
      spam: true,
      data: { name: '', contact: '', subject: '', message: '' },
    };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!name || !contact || !subject || !message) {
    return { ok: false, error: 'Bitte fülle alle Pflichtfelder aus.' };
  }

  if (name.length > FIELD_LIMITS.name) {
    return { ok: false, error: `Der Name darf maximal ${FIELD_LIMITS.name} Zeichen lang sein.` };
  }

  if (contact.length > FIELD_LIMITS.contact) {
    return { ok: false, error: `Das Kontaktfeld darf maximal ${FIELD_LIMITS.contact} Zeichen lang sein.` };
  }

  if (subject.length > FIELD_LIMITS.subject) {
    return { ok: false, error: `Der Betreff darf maximal ${FIELD_LIMITS.subject} Zeichen lang sein.` };
  }

  if (message.length > FIELD_LIMITS.message) {
    return { ok: false, error: `Die Nachricht darf maximal ${FIELD_LIMITS.message} Zeichen lang sein.` };
  }

  return {
    ok: true,
    data: { name, contact, subject, message },
  };
}
