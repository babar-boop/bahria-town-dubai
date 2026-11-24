/* Official Bahria Town Dubai logo (bahriatown-dubai.com/images/logo.svg) —
   gold "B" monogram + white "BAHRIA TOWN DUBAI" wordmark, made for dark
   backgrounds. Used in the header nav and the footer (larger).
   `light` uses logo-dark.svg — the same logo with an ink wordmark, for
   light backgrounds (property detail page header). */
export default function Logo({ dark = false, light = false }: { dark?: boolean; light?: boolean }) {
  return (
    <a href="/" className="flex shrink-0 items-center" aria-label="Bahria Town Dubai — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={light ? "/images/logo-dark.svg" : "/images/logo.svg"}
        alt="Bahria Town Dubai"
        className={dark ? "h-11 w-auto" : "h-9 w-auto"}
      />
    </a>
  );
}
