/**
 * Every raster image the page uses, in one place.
 * Files live in /public/images. The originals they were made from are in /assets-source.
 */
export type Asset = { src: string; w: number; h: number; alt: string };

const img = (file: string) => `/images/${file}`;

export const assets = {
  heroTruck: { src: img("hero-truck.png"), w: 1408, h: 704, alt: "Truck with a translucent orange container showing the cargo loaded inside" },
  containerAngle: { src: img("container-angle.png"), w: 927, h: 1060, alt: "Orange shipping container seen from above" },
  containerWireframe: { src: img("container-wireframe.png"), w: 1024, h: 1024, alt: "Wireframe view of a loaded container lifted by a crane hook" },
  truckFront: { src: img("truck-front-orange.png"), w: 600, h: 600, alt: "Orange truck, front view" },
  usecaseContainers: { src: img("usecase-containers.jpg"), w: 896, h: 1120, alt: "Stacked shipping containers at a port" },
  usecaseDock: { src: img("usecase-dock.jpg"), w: 896, h: 1120, alt: "Worker loading boxes into a trailer at a warehouse dock" },
  usecasePallets: { src: img("usecase-pallets.jpg"), w: 896, h: 1120, alt: "Boxes on a pallet jack inside a warehouse" },
  testimonial1: { src: img("testimonial-1.jpg"), w: 900, h: 1100, alt: "Portrait of Kashmir Khan" },
  testimonial2: { src: img("testimonial-2.jpg"), w: 900, h: 1100, alt: "Portrait of Ayesha Rahman" },
  testimonial3: { src: img("testimonial-3.jpg"), w: 900, h: 1100, alt: "Portrait of Imran Siddiqui" },
  ctaWall: { src: img("cta-container-wall.jpg"), w: 1408, h: 704, alt: "" },
  mapDark: { src: img("map-dark.jpg"), w: 696, h: 496, alt: "Live map with the vehicle route" },
  pallet: { src: img("pallet.png"), w: 512, h: 512, alt: "Euro pallet" },
  isoContainer: { src: img("iso-container.png"), w: 512, h: 512, alt: "ISO container" },
  avatarUser: { src: img("avatar-user.jpg"), w: 512, h: 512, alt: "Signed-in user" },
  avatarCustomer: { src: img("avatar-customer.jpg"), w: 512, h: 512, alt: "Elena Moretti" },
} satisfies Record<string, Asset>;
