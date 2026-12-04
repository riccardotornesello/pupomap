export const site = {
  name: "PupoMap Gallipoli",
  shortName: "PupoMap",
  description:
    "La mappa dei Pupi di Capodanno di Gallipoli: scopri dove si trovano, chi li ha costruiti e la loro storia prima del grande falò di mezzanotte.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  owner: {
    name: process.env.NEXT_PUBLIC_OWNER_NAME || "[Nome del titolare]",
    address:
      process.env.NEXT_PUBLIC_OWNER_ADDRESS || "[Indirizzo del titolare]",
    email: process.env.NEXT_PUBLIC_OWNER_EMAIL || "[email@esempio.it]",
    vat: process.env.NEXT_PUBLIC_OWNER_VAT || "",
  },
  // Date the legal documents were last updated.
  legalUpdated: "5 dicembre 2026",
  // Map center: Gallipoli (LE)
  center: { lat: 40.0545, lng: 17.9905 },
};
