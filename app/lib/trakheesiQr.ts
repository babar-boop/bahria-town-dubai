export type TrakheesiQr = {
  src: string;
  label: string;
  projectNo: string;
  href: string;
};

const TRAKHEESI_QR_BY_PROJECT: Record<string, TrakheesiQr> = {
  "altura-2": {
    src: "/images/qr/altura-2.png",
    label: "Waada - Altura 2",
    projectNo: "4085",
    href: "https://trakheesi.dubailand.gov.ae/rev/madmoun/listing/validation?khevJujtDig=RHBJ0FL5TXB4EHI7L298BRQ6RGX737W2F6F4HZCYGNDZRAHJW",
  },
  altura: {
    src: "/images/qr/altura.png",
    label: "Waada - Altura 1",
    projectNo: "4163",
    href: "https://trakheesi.dubailand.gov.ae/rev/madmoun/listing/validation?khevJujtDig=OMGWY2BK19PW15L7GCUH4I0QUH37ATY23YYIXNILFCVUVJXJZ",
  },
  "cascada-2": {
    src: "/images/qr/cascada-2.png",
    label: "Waada - Cascada 2",
    projectNo: "3732",
    href: "https://trakheesi.dubailand.gov.ae/rev/madmoun/listing/validation?khevJujtDig=XUV1E1J3K38V9M48OEYNYMNFOAYVW3UEY3C7ZPENBTUUZOLTF",
  },
  cascada: {
    src: "/images/qr/cascada.png",
    label: "Waada - Cascada 1",
    projectNo: "3731",
    href: "https://trakheesi.dubailand.gov.ae/rev/madmoun/listing/validation?khevJujtDig=N7KRMC6XUSIYXQGRBT7EQGQFODGI2JU7REXEYTRTSXQBJTOJH",
  },
  rayhan: {
    src: "/images/qr/rayhan.png",
    label: "Waada - Rayhan 1",
    projectNo: "3730",
    href: "https://trakheesi.dubailand.gov.ae/rev/madmoun/listing/validation?khevJujtDig=17W6HEIX8Q4NH793R9OHL4ULD80S0JMI539PHOJKEGYMHFJGJ",
  },
  raiha: {
    src: "/images/qr/raiha.png",
    label: "Waada - Raiha",
    projectNo: "3783",
    href: "https://trakheesi.dubailand.gov.ae/rev/madmoun/listing/validation?khevJujtDig=O6ME7GFGWZIX5GEUECSRMIXILZVB7URW7EFQCYPAGFGTVVAQG",
  },
};

export function getTrakheesiQrBySlug(slug: string): TrakheesiQr | null {
  return TRAKHEESI_QR_BY_PROJECT[slug] ?? null;
}

export function getTrakheesiQrByPath(normalizedPath: string): TrakheesiQr | null {
  if (normalizedPath === "/properties/waada-altura-1br-hot-offer") {
    return TRAKHEESI_QR_BY_PROJECT.altura;
  }
  for (const key of ["altura-2", "altura", "cascada-2", "cascada", "rayhan", "raiha"] as const) {
    if (normalizedPath === `/project/${key}` || normalizedPath.endsWith(`-in-${key}`)) {
      return TRAKHEESI_QR_BY_PROJECT[key];
    }
  }
  return null;
}

