import { bangaloreLocationInput } from "./bangalore-locations";

export type BangaloreGmbPoint = {
  id: string;
  businessName: string;
  shortName: string;
  address: string;
  city: "Bengaluru";
  region: "Karnataka";
  pincode: string;
  mapUrl: string;
  mapEmbedUrl: string;
  geo: {
    latitude: number;
    longitude: number;
  };
};

const mapEmbedUrl = (address: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`;

const mathikereMapPoint = "13.0315747,77.5535125";

export const bangaloreGmbPoints: BangaloreGmbPoint[] = [
  {
    id: "bangalore-mathikere",
    businessName: "Lokesh Safety Solutions",
    shortName: "Mathikere",
    address: "Mathikere, Bengaluru, Karnataka 560054",
    city: "Bengaluru",
    region: "Karnataka",
    pincode: "560054",
    mapUrl: `https://maps.google.com/?q=${mathikereMapPoint}`,
    mapEmbedUrl: mapEmbedUrl(mathikereMapPoint),
    geo: {
      latitude: 13.0315747,
      longitude: 77.5535125,
    },
  },
  {
    id: "bangalore-bellandur",
    businessName: "Lokesh Safety Solutions",
    shortName: "Bellandur",
    address:
      "Doddamma Devi Temple Rd, Bellandur, Bengaluru, Karnataka 560103",
    city: "Bengaluru",
    region: "Karnataka",
    pincode: "560103",
    mapUrl: "https://maps.app.goo.gl/AWdNa2yP6Nw5EL2v9?g_st=aw",
    mapEmbedUrl: mapEmbedUrl(
      "Doddamma Devi Temple Rd, Bellandur, Bengaluru, Karnataka 560103"
    ),
    geo: {
      latitude: 12.9299,
      longitude: 77.6784,
    },
  },
];

export const primaryBangaloreGmbPoint = bangaloreGmbPoints[0];

export const bangaloreGmbCoverage = bangaloreGmbPoints.map(
  (point, pointIndex) => ({
    point,
    locationSlugs: bangaloreLocationInput
      .filter((_, locationIndex) => locationIndex % bangaloreGmbPoints.length === pointIndex)
      .map((location) => location.slug),
  })
);

export function getGmbPointForLocation(location: {
  city: string;
  slug: string;
}) {
  if (location.city !== "Bangalore") {
    return undefined;
  }

  const locationIndex = bangaloreLocationInput.findIndex(
    (item) => item.slug === location.slug
  );

  if (locationIndex < 0) {
    return undefined;
  }

  return bangaloreGmbPoints[locationIndex % bangaloreGmbPoints.length];
}
