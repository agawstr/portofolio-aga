export type Project = { id: string; role?: string; name: string; description: string; category: string; filter: "Web Development" | "Mobile Application" | "AI & Innovation" | "UI/UX"; tech: string[]; image: string; live?: string; github?: string; featured?: boolean };
export type PhotoCategory = "event" | "street" | "candid" | "portrait";
export type Photo = { id: string; src: string; alt: string; category: PhotoCategory; title: string; caption?: string; year?: number; featured?: boolean; width?: number; height?: number; placeholder?: boolean };
