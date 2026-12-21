import { stores } from "@/lib/stores";
import type { Locale } from "@/lib/i18n";

export function JsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": Object.values(stores).map((store) => ({
      "@type": "Restaurant",
      name: store.name.en,
      image: "https://noodles-24.com/images/hero-shelf.webp",
      servesCuisine: ["Ramen", "Korean", "Japanese"],
      priceRange: "¥",
      address: {
        "@type": "PostalAddress",
        streetAddress: store.addressEn,
        addressLocality: store.id === "harajuku" ? "Shibuya" : "Taito",
        addressRegion: "Tokyo",
        addressCountry: "JP",
      },
      geo: { "@type": "GeoCoordinates", latitude: store.lat, longitude: store.lng },
      url: `https://noodles-24.com/${locale}/${store.slug}`,
      acceptsReservations: false,
      paymentAccepted: "Credit Card, E-money, QR Payment",
      openingHours: "Mo-Su 00:00-23:59",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
