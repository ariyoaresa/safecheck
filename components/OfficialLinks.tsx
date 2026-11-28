const LINKS = [
  {
    title: "NAFDAC Greenbook",
    subtitle: "Verify registered drug products officially",
    url: "https://greenbook.nafdac.gov.ng/",
  },
  {
    title: "Report a Fake Product (NAFDAC)",
    subtitle: "Report suspicious or substandard products",
    url: "https://greenbook.nafdac.gov.ng/report/sf",
  },
  {
    title: "SON MANCAP Certified List",
    subtitle: "Check Standards Organisation of Nigeria records",
    url: "https://son.gov.ng/mancapservice/",
  },
  {
    title: "NAFDAC Official Website",
    subtitle: "News, recalls, and safety alerts",
    url: "https://nafdac.gov.ng/",
  },
];

export default function OfficialLinks() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-2.5">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Continue the check (Official Sources)
        </h4>
      </div>
      <p className="text-xs text-gray-500">
        Counterfeiters can copy registration numbers. Confirm directly with NAFDAC or SON:
      </p>
      <div className="space-y-2 pt-1">
        {LINKS.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-2.5 rounded-xl border border-gray-100 hover:border-[#0E4F4A]/40 hover:bg-[#E6F2F1]/30 transition group"
          >
            <div>
              <div className="text-sm font-semibold text-[#0E4F4A] group-hover:underline">
                {link.title}
              </div>
              <div className="text-xs text-gray-500">{link.subtitle}</div>
            </div>
            <svg
              className="w-4 h-4 text-gray-400 group-hover:text-[#0E4F4A] shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}
