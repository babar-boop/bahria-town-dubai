export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
      <nav
        className="flex flex-wrap items-center gap-2 text-[14px] text-stone-500"
        aria-label="Breadcrumb"
      >
        <a href="/" className="inline-flex min-h-[44px] items-center gap-1.5 hover:text-gold-dark md:min-h-0 md:py-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4 shrink-0">
            <path d="M3 11l9-8 9 8M5 10v10h14V10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Home
        </a>
        {items.map((item) => (
          <span key={item.label} className="flex items-center gap-2">
            <span>&gt;</span>
            {item.href ? (
              <a href={item.href} className="inline-flex min-h-[44px] items-center hover:text-gold-dark md:min-h-0 md:py-1">
                {item.label}
              </a>
            ) : (
              <span className="py-1 text-stone-600">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    </div>
  );
}

