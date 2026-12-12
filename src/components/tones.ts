/**
 * Editorial blue accent definitions strictly using Webigraph's six-color palette.
 */
export type BlueAccentName = "ocean" | "steel" | "sky" | "navy";

export type BlueAccent = {
  bar: string;
  iconBox: string;
  text: string;
};

export const BLUE_ACCENTS: Record<BlueAccentName, BlueAccent> = {
  ocean: {
    bar: "bg-brand-ocean",
    iconBox: "bg-brand-ocean text-white",
    text: "text-brand-ocean",
  },
  steel: {
    bar: "bg-brand-steel",
    iconBox: "bg-brand-steel text-white",
    text: "text-brand-steel",
  },
  sky: {
    bar: "bg-brand-sky",
    iconBox: "bg-brand-sky/20 text-brand-ocean border border-brand-sky/40",
    text: "text-brand-ocean",
  },
  navy: {
    bar: "bg-brand-navy",
    iconBox: "bg-brand-navy text-brand-sky",
    text: "text-brand-navy",
  },
};

const ROTATION: BlueAccentName[] = ["ocean", "steel", "sky", "navy"];
export const accentAt = (i: number): BlueAccent => BLUE_ACCENTS[ROTATION[i % ROTATION.length]];
