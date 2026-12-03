import { PROJECTS, PROPERTY_DETAILS } from "../data";

export interface LeadSubmissionInput {
  name: string;
  phone: string;
  email: string;
  project?: string;
  property_type?: string;
  key_requirement?: string;
  activity_description?: string;
  formName?: string;
}

function inferPageContext(pathname: string) {
  const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";

  if (path.startsWith("/project/") || path.startsWith("/properties/")) {
    const slug = path.replace(/^\/(project|properties)\//, "");
    const detail = PROPERTY_DETAILS[slug];
    if (detail) {
      return { project: detail.name, property_type: detail.type };
    }
    if (slug.includes("altura-2")) {
      return { project: "Altura 2 at Waada", property_type: "Apartment" };
    }
    if (slug.includes("altura")) {
      return { project: "Altura at Waada", property_type: "Apartment" };
    }
    if (slug.includes("cascada-2")) {
      return { project: "Cascada 2 at Waada", property_type: "Apartment" };
    }
    if (slug.includes("cascada")) {
      return { project: "Cascada at Waada", property_type: "Apartment" };
    }
    if (slug.includes("rayhan")) {
      return { project: "Rayhan 1 at Waada", property_type: "Townhouse" };
    }
    if (slug.includes("raima")) {
      return { project: "Raima at Waada", property_type: "Villa" };
    }
    if (slug.includes("raiha")) {
      return { project: "Raiha Villas at Waada", property_type: "Villa" };
    }
  }

  if (path === "/villas") return { project: "", property_type: "Villa" };
  if (path === "/apartments") return { project: "", property_type: "Apartment" };
  if (path === "/townhouses") return { project: "", property_type: "Townhouse" };
  if (path === "/community") return { project: "Waada — Master Community", property_type: "" };
  if (path === "/dubai-south-community") return { project: "Dubai South — Community", property_type: "" };

  return { project: "", property_type: "" };
}

function inferTypeFromProjectName(projectName: string): string {
  if (!projectName) return "";
  const lower = projectName.toLowerCase();
  const match = PROJECTS.find(
    (p) => p.name.toLowerCase() === lower || p.key.toLowerCase() === lower,
  );
  if (match && match.type !== "Master Community" && match.type !== "Coming Soon") {
    return match.type.replace(/s$/, "");
  }
  if (lower.includes("villa")) return "Villa";
  if (lower.includes("townhouse")) return "Townhouse";
  if (lower.includes("altura") || lower.includes("cascada") || lower.includes("apartment")) return "Apartment";
  return "";
}

export async function submitLead(input: LeadSubmissionInput): Promise<{ ok: boolean; error?: string }> {
  const campaignUrl = typeof window !== "undefined" ? window.location.href : "";
  const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
  const params =
    typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams();

  const pageCtx = inferPageContext(pathname);
  const selectedProject =
    input.project && input.project !== "Any Project" ? input.project.trim() : pageCtx.project;
  const propertyType =
    input.property_type || inferTypeFromProjectName(selectedProject) || pageCtx.property_type;

  const utmSource = params.get("utm_source") || "";
  const utmCampaign = params.get("utm_campaign") || "";

  const formLabel = input.formName || "Website Form";
  const baseRequirement = input.key_requirement?.trim() || formLabel;
  const keyRequirement =
    selectedProject && !baseRequirement.toLowerCase().includes(selectedProject.toLowerCase())
      ? `${baseRequirement} - ${selectedProject}`
      : baseRequirement;

  const descParts = [
    input.activity_description?.trim(),
    `Form: ${formLabel}`,
    selectedProject ? `Project: ${selectedProject}` : "",
    campaignUrl ? `Page URL: ${campaignUrl}` : "",
  ].filter(Boolean);

  const payload = {
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    source: utmSource || "Website",
    sub_source: "bahriatown-dubai.com",
    utm_campaign: utmCampaign,
    campaign_url: campaignUrl,
    project: selectedProject,
    developer: "BT Holdings (BT Properties)",
    community: "Waada, Dubai South",
    property_type: propertyType,
    key_requirement: keyRequirement,
    activity_description: descParts.join(" | "),
  };

  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || "Unable to submit right now. Please try again." };
    }
    if (typeof window !== "undefined") {
      window.location.assign("/thank-you");
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Network error. Please check your connection and try again." };
  }
}

