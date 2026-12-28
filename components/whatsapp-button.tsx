export default function WhatsAppButton() {
  const phoneNumber = "971565564136";
  const defaultMessage = encodeURIComponent(
    "Hi Stibin, I saw your portfolio and would like to connect regarding a project / opportunity."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      aria-label="Chat with Stibin on WhatsApp"
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#128c51] text-white transition hover:bg-[#107544] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="size-6"
        aria-hidden="true"
      >
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.42 0-2.82-.37-4.06-1.07l-.29-.17-3.12.82.83-3.04-.19-.3a8.21 8.21 0 0 1-1.26-4.48c0-4.54 3.7-8.24 8.24-8.24zm4.79 11.66c-.2-.1-.18-.09-.98-.49-.79-.4-1.04-.4-1.18-.18-.14.2-.55.69-.67.83-.12.14-.24.16-.44.06-.2-.1-.85-.31-1.63-1-.6-.53-1.01-1.19-1.13-1.39-.12-.2-.01-.31.09-.41.09-.09.2-.24.3-.35.1-.12.14-.2.2-.34.07-.14.03-.26-.02-.36-.05-.1-.45-1.09-.62-1.5-.16-.39-.33-.34-.45-.34h-.39c-.13 0-.35.05-.53.25-.19.2-.71.7-.71 1.7 0 1 .73 1.97.83 2.11.1.14 1.43 2.19 3.47 3.07.49.21.87.33 1.16.43.49.16.94.13 1.3.08.39-.06 1.2-.49 1.37-.96.17-.48.17-.89.12-.98-.05-.1-.19-.15-.39-.25z" />
      </svg>
    </a>
  );
}
