import Link from "next/link";

const cards = [
  {
    href: "/unitsofmeasure",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
        <path d="M3 6h18M3 12h12M3 18h6" strokeLinecap="round" />
        <circle cx="19" cy="18" r="2.5" />
        <path d="M19 15.5V5" strokeLinecap="round" />
      </svg>
    ),
    label: "Units of Measure",
    description: "Manage standard measurement units for medical tests.",
    tag: "Configuration",
  },
  {
    href: "/testcategories",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
        <rect x="3" y="3" width="8" height="8" rx="1.5" />
        <rect x="13" y="3" width="8" height="8" rx="1.5" />
        <rect x="3" y="13" width="8" height="8" rx="1.5" />
        <path d="M13 17h8M17 13v8" strokeLinecap="round" />
      </svg>
    ),
    label: "Test Categories",
    description: "Organize medical tests into categories like CBC, LFT, and more.",
    tag: "Organization",
  },
  {
    href: "/medicaltests",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
        <path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9" strokeLinecap="round" />
        <path d="M9 3l6 6h6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 12v5M9.5 14.5h5" strokeLinecap="round" />
      </svg>
    ),
    label: "Medical Tests",
    description: "Create and manage test definitions, reference ranges, and units.",
    tag: "Management",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen px-6 py-14 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <span
          className="inline-block text-xs font-medium tracking-widest uppercase mb-3 px-3 py-1 rounded-full"
          style={{ background: "var(--primary-light)", color: "var(--primary)" }}
        >
          Medical App
        </span>
        <h1
          className="text-4xl font-semibold tracking-tight mb-2"
          style={{ color: "var(--foreground)" }}
        >
          Dashboard
        </h1>
        <p className="text-base" style={{ color: "var(--text-muted)" }}>
          Select a module to manage your medical data.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {cards.map(({ href, icon, label, description, tag }) => (
          <Link
            key={href}
            href={href}
            className="group flex flex-col gap-5 p-6 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            style={{
              background: "var(--card-bg)",
              borderColor: "var(--border)",
            }}
          >
            {/* Icon */}
            <div
              className="w-12 h-12 flex items-center justify-center rounded-xl transition-colors duration-200"
              style={{
                background: "var(--primary-light)",
                color: "var(--primary)",
              }}
            >
              {icon}
            </div>

            {/* Text */}
            <div className="flex flex-col gap-1.5 flex-1">
              <p
                className="text-[11px] font-medium tracking-widest uppercase"
                style={{ color: "var(--primary-muted)" }}
              >
                {tag}
              </p>
              <h2
                className="text-lg font-semibold leading-snug"
                style={{ color: "var(--foreground)" }}
              >
                {label}
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {description}
              </p>
            </div>

            {/* Arrow */}
            <div
              className="flex items-center gap-1 text-sm font-medium transition-colors duration-200"
              style={{ color: "var(--primary)" }}
            >
              Open
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}