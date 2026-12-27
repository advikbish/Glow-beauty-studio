export interface ContactFormData {
  name: string;
  phone: string;
  item: string;
  message: string;
}

export interface ContactSubmitResult {
  ok: boolean;
  message: string;
}

/**
 * Isolated form submission handler.
 * Currently runs in demo mode without storing data.
 * Replace the body of this function later when connecting a backend or database.
 */
export function submitContactForm(_data: ContactFormData): ContactSubmitResult {
  return {
    ok: true,
    message: 'Thank you! This is a demo form, your message is not saved yet.',
  };
}
