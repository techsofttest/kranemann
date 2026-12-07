import { ProductCategory } from "@/types/catalogue";

export type CategoryCardItem = {
  title: string;
  image: string;
  matchingCategory: ProductCategory;
};

export const categoryCards: CategoryCardItem[] = [
  {
    title: "Electric Chain Hoists",
    image: "/products/categories/Industrial Orange Electric Chain Hoist.png",
    matchingCategory: "Electric chain hoists",
  },
  {
    title: "Manual Chain Hoists",
    image: "/products/categories/Industrial Chain Hoist Product Photo.png",
    matchingCategory: "Manual chain hoists",
  },
  {
    title: "Wire Rope Hoists",
    image: "/products/categories/Industrial Orange Wire Rope Hoist.png",
    matchingCategory: "Wire rope hoists",
  },
  {
    title: "Hoist/Trolley Parts",
    image: "/products/categories/Industrial Trolley Hoist Wheel Assembly.png",
    matchingCategory: "All products",
  },
  {
    title: "Trolleys/Beam Clamps",
    image: "/products/categories/Industrial Orange Beam Trolley Assembly.png",
    matchingCategory: "All products",
  },
  {
    title: "VFD-Motor Controls",
    image: "/products/categories/Industrial Drive Controller with Orange Accents.png",
    matchingCategory: "All products",
  },
  {
    title: "Pendant/PB Stations",
    image: "/products/categories/Industrial Orange Pendant Control Station.png",
    matchingCategory: "All products",
  },
  {
    title: "Radio Controls",
    image: "/products/categories/Industrial Orange Joystick Transmitter.png",
    matchingCategory: "All products",
  },
  {
    title: "Electrification",
    image: "/products/categories/Industrial Overhead Conductor Rail Assembly.png",
    matchingCategory: "All products",
  },
  {
    title: "Cranes",
    image: "/products/categories/Orange and Black Industrial Overhead Crane.png",
    matchingCategory: "Cranes",
  },
  {
    title: "Below The Hook",
    image: "/products/categories/Industrial Lifting Spreader Beam.png",
    matchingCategory: "All products",
  },
  {
    title: "Clearance Items",
    image: "/products/categories/Clearance Items.png",
    matchingCategory: "All products",
  },
];
