export type PupoPublic = {
  id: number;
  slug: string;
  name: string;
  description: string;
  author: string;
  address: string;
  year: number;
  lat: number;
  lng: number;
  imageId: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
};

export const imageUrl = (id: string, variant: "full" | "thumb" = "full") =>
  `/img/${id}${variant === "thumb" ? "?v=thumb" : ""}`;
