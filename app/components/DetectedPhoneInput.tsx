"use client";

import { useState, useEffect, useRef } from "react";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { LOCAL_FLAG_ISO2 } from "./flags";
import { CONTACT_PHONE_LOCAL } from "../lib/contact";

const LOCAL_FLAGS = LOCAL_FLAG_ISO2.map((iso2) => ({
  iso2: iso2 as "ae",
  src: `/flags/${iso2}.svg`,
}));

interface DetectedPhoneInputProps {
  id?: string;
  value: string;
  onChange: (phone: string, phoneEntered: boolean) => void;
  placeholder?: string;
  className?: string;
}

/**
 * International phone input with local flag icons, timezone/IP country auto-detection,
 * SSR hydration guard, and >=4 local digits validation shared across lead forms.
 */
export default function DetectedPhoneInput({
  id,
  value,
  onChange,
  placeholder = CONTACT_PHONE_LOCAL,
  className = "",
}: DetectedPhoneInputProps) {
  const [mounted, setMounted] = useState(false);
  const [country, setCountry] = useState("ae");
  const hasDetectedRef = useRef(false);
  const phoneEditedRef = useRef(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    setMounted(true);
    if (hasDetectedRef.current) return;
    hasDetectedRef.current = true;

    const applyDetectedCountry = (code: string) => {
      if (!code || phoneEditedRef.current) return;
      onChangeRef.current("", false);
      setCountry((prev) => (prev === code ? prev : code));
    };

    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      let detected = "";
      if (tz.includes("Karachi")) detected = "pk";
      else if (tz.includes("Dubai")) detected = "ae";
      else if (tz.includes("Riyadh")) detected = "sa";
      else if (tz.includes("London")) detected = "gb";
      else if (tz.includes("Kolkata")) detected = "in";
      else if (tz.includes("Dhaka")) detected = "bd";
      else if (tz.includes("New_York") || tz.includes("Chicago") || tz.includes("Los_Angeles")) detected = "us";
      else if (tz.includes("Toronto") || tz.includes("Vancouver")) detected = "ca";

      if (detected && detected !== "ae") {
        applyDetectedCountry(detected);
      }
    } catch {}

    fetch("https://api.country.is")
      .then((res) => res.json())
      .then((data) => {
        if (data?.country) {
          const code = String(data.country).toLowerCase();
          if (LOCAL_FLAG_ISO2.includes(code)) {
            applyDetectedCountry(code);
          }
        }
      })
      .catch(() => {
        fetch("https://ipwho.is/")
          .then((res) => res.json())
          .then((data) => {
            if (data?.country_code) {
              const code = String(data.country_code).toLowerCase();
              if (LOCAL_FLAG_ISO2.includes(code)) {
                applyDetectedCountry(code);
              }
            }
          })
          .catch(() => {});
      });
  }, []);

  if (!mounted) {
    return (
      <div className={`flex h-12 w-full overflow-hidden rounded-lg border border-stone-300 bg-white ${className}`}>
        <span
          aria-hidden="true"
          className="flex shrink-0 items-center gap-1.5 border-r border-stone-300 px-2.5"
        >
          <img src="/flags/ae.svg" alt="" width={24} height={24} className="h-6 w-6" />
          <span className="border-x-4 border-t-4 border-x-transparent border-t-stone-500" />
        </span>
        <input
          id={id}
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="tel"
          value={value || "+971 "}
          onChange={(e) => {
            phoneEditedRef.current = true;
            onChange(e.target.value, e.target.value.trim().length > 4);
          }}
          placeholder={placeholder}
          className="w-full px-3 text-[14px] outline-none"
        />
      </div>
    );
  }

  return (
    <PhoneInput
      key={country}
      defaultCountry={country}
      flags={LOCAL_FLAGS}
      value={value}
      onChange={(phone, meta) => {
        const digits = phone.replace(/\D/g, "");
        const dialDigits = meta.country.dialCode || "";
        const localDigits = digits.startsWith(dialDigits)
          ? digits.slice(dialDigits.length)
          : digits;
        if (localDigits.length > 0 || meta.country.iso2 !== country) {
          phoneEditedRef.current = true;
        }
        onChange(phone, localDigits.length >= 4);
      }}
      placeholder={placeholder}
      className={`w-full ${className}`}
      inputProps={id ? { id } : undefined}
      inputStyle={{ width: "100%" }}
      countrySelectorStyleProps={{
        buttonStyle: { paddingInline: "10px" },
        dropdownStyleProps: {
          style: { zIndex: 30, width: "min(280px, calc(100vw - 3rem))", borderRadius: "10px" },
        },
      }}
      style={
        {
          "--react-international-phone-height": "48px",
          "--react-international-phone-border-color": "#d6d3d1",
          "--react-international-phone-border-radius": "8px",
          "--react-international-phone-font-size": "max(1rem, 14px)",
          "--react-international-phone-dropdown-top": "52px",
          "--react-international-phone-selected-dropdown-item-background-color": "#f3efe9",
          "--react-international-phone-selected-dropdown-item-text-color": "#1c1917",
        } as React.CSSProperties
      }
    />
  );
}
