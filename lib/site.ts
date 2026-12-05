export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.stibin.website";

export const SITE_NAME = "Stibin Augustine Portfolio";

export const AUTHOR = {
  name: "Stibin Augustine",
  givenName: "Stibin",
  familyName: "Augustine",
  jobTitle: "Freelance Full-Stack Developer, Flutter Engineer & Digital Marketer",
  email: "stibinaugustine3047@gmail.com",
  phone: "+971565564136",
  phoneDisplay: "+971 56 556 4136",
  whatsappUrl:
    "https://wa.me/971565564136?text=Hi%20Stibin%2C%20I%20found%20your%20website%20and%20would%20like%20to%20discuss%20a%20freelance%20project.",
  location: {
    streetAddress: "Bur Dubai",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
    latitude: 25.2632,
    longitude: 55.2972,
  },
  sameAs: [
    "https://stibin.online",
    "https://github.com/stibinottathai",
  ],
} as const;
