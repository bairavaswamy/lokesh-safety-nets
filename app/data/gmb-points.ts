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

export const bangaloreGmbPoints: BangaloreGmbPoint[] = [
  {
    id: "bangalore-mathikere",
    businessName: "Lokesh Safety Solutions",
    shortName: "Mathikere",
    address:
      "39, 1st Main Rd, Muthyala Nagar, Gokula Extension, Mathikere, Bengaluru, Karnataka 560054",
    city: "Bengaluru",
    region: "Karnataka",
    pincode: "560054",
    mapUrl:
      "https://maps.google.com/maps/search/39%2C%201st%20Main%20Rd%2C%20Muthyala%20Nagar%2C%20Gokula%20Extension%2C%20Mathikere%2C%20Bengaluru%2C%20Karnataka%20560054%2C%20India/@13.040323031727784,77.55350176244974,17z?hl=en",
    mapEmbedUrl: mapEmbedUrl(
      "39, 1st Main Rd, Muthyala Nagar, Gokula Extension, Mathikere, Bengaluru, Karnataka 560054"
    ),
    geo: {
      latitude: 13.040323031727784,
      longitude: 77.55350176244974,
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
