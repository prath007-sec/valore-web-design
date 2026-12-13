import { CONTACT_EMAIL } from "@/lib/submitInquiry";

/** Error line for the inquiry forms, with a pre-filled email as the fallback. */
export default function InquiryError({ message, mailto }: { message: string; mailto: string }) {
  return (
    <p role="alert" className="text-xs text-red-500 font-sans text-center leading-relaxed">
      {message}{" "}
      <a href={mailto} className="underline underline-offset-2 font-semibold">
        Send it by email instead
      </a>{" "}
      ({CONTACT_EMAIL}).
    </p>
  );
}
