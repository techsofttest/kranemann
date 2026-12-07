export type ResourceCategory =
  | "All"
  | "Datasheets"
  | "Manuals"
  | "Safety & Compliance"
  | "CAD & Drawings";

export type ResourceItem = {
  id: string;
  title: string;
  category: Exclude<ResourceCategory, "All">;
  description: string;
  format: string;
  size: string;
  updated: string;
};

export const resourcesData: ResourceItem[] = [
  {
    id: "res-1",
    title: "Electric Chain Hoist KCE Series — Technical Datasheet",
    category: "Datasheets",
    description:
      "Complete load capacities, lifting speeds, headroom dimensions, and electrical ratings for KCE-250 to KCE-500.",
    format: "PDF",
    size: "2.4 MB",
    updated: "Nov 2026",
  },
  {
    id: "res-2",
    title: "Wire Rope Hoist KWR Series — Load & Duty Cycle Chart",
    category: "Datasheets",
    description:
      "FEM/ISO duty classifications, drum grooving specs, and dual-brake torque ratings for heavy wire rope hoists.",
    format: "PDF",
    size: "3.1 MB",
    updated: "Oct 2026",
  },
  {
    id: "res-3",
    title: "Overhead Bridge Crane — Commissioning & Maintenance Manual",
    category: "Manuals",
    description:
      "Step-by-step installation, rail alignment tolerances, VFD ramp setup, and preventative maintenance intervals.",
    format: "PDF",
    size: "5.8 MB",
    updated: "Nov 2026",
  },
  {
    id: "res-4",
    title: "Manual Chain Block & Lever Hoist — Operator Handbook",
    category: "Manuals",
    description:
      "Pre-operation rigging checks, load chain wear limits, and lubrication schedule for field maintenance crews.",
    format: "PDF",
    size: "1.9 MB",
    updated: "Sep 2026",
  },
  {
    id: "res-5",
    title: "Annual Crane Safety Inspection & Load Testing Checklist",
    category: "Safety & Compliance",
    description:
      "EN / ISO 9001 and ASME B30 compliant inspection checklist covering hooks, brakes, limit switches, and structural welds.",
    format: "PDF",
    size: "1.2 MB",
    updated: "Dec 2026",
  },
  {
    id: "res-6",
    title: "Hazardous & High-Temperature Lifting Compliance Guide",
    category: "Safety & Compliance",
    description:
      "Engineering guidelines for operating hoists and cranes in foundry, chemical, and outdoor marine environments.",
    format: "PDF",
    size: "2.7 MB",
    updated: "Oct 2026",
  },
  {
    id: "res-7",
    title: "Single & Double Girder Bridge Crane — 2D/3D CAD Package",
    category: "CAD & Drawings",
    description:
      "Dimensional DWG/STEP files for facility layout, runway beam clearance, and hook approach planning.",
    format: "ZIP (DWG/STEP)",
    size: "14.5 MB",
    updated: "Nov 2026",
  },
  {
    id: "res-8",
    title: "Spreader Beam & Below-the-Hook — Rigging Geometry Drawings",
    category: "CAD & Drawings",
    description:
      "Standard span drawings and lifting lug details for modular spreader beams from 10 to 80 tonnes.",
    format: "DWG / PDF",
    size: "4.6 MB",
    updated: "Oct 2026",
  },
];
