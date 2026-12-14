// Sends a form submission straight from the browser to Web3Forms, which emails it.
//
// It has to run in the browser: Web3Forms' free plan blocks requests from servers
// (Vercel functions get a Cloudflare challenge page back). The access key is meant
// to be public; it only lets someone send email to our own inbox.
//
// Send FormData, not JSON: a JSON body makes the browser send a CORS preflight,
// which Web3Forms does not answer.

const WEB3FORMS_ACCESS_KEY = "e14de78b-3654-4397-bdb0-a24c9e3745dc";
export const CONTACT_EMAIL = "contact@valorewebdesign.com";

export type Inquiry = {
  name: string;
  email: string;
  subject: string;
  fields: Record<string, string | undefined>;
  /** Value of the hidden "botcheck" honeypot; real people leave it empty. */
  botcheck?: boolean;
};

export type InquiryResult = { ok: true } | { ok: false; message: string };

export async function submitInquiry(inquiry: Inquiry): Promise<InquiryResult> {
  // A bot filled the hidden field: pretend it worked and send nothing.
  if (inquiry.botcheck) return { ok: true };

  const body = new FormData();
  body.append("access_key", WEB3FORMS_ACCESS_KEY);
  body.append("subject", inquiry.subject);
  body.append("from_name", inquiry.name);
  body.append("name", inquiry.name);
  body.append("email", inquiry.email); // Web3Forms uses this as the reply-to address
  for (const [key, value] of Object.entries(inquiry.fields)) {
    if (value && value.trim()) body.append(key, value.trim());
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success) return { ok: true };
    return {
      ok: false,
      message: data?.message || `The form service returned an error (${res.status}).`,
    };
  } catch {
    return { ok: false, message: "We couldn't reach the form service." };
  }
}

/** A mailto: link with the inquiry pre-filled, offered when sending fails. */
export function inquiryMailto(inquiry: Inquiry): string {
  const lines = [
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    ...Object.entries(inquiry.fields)
      .filter(([, v]) => v && v.trim())
      .map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`),
  ];
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(inquiry.subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
