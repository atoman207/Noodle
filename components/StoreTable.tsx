import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";
import type { Store } from "@/lib/stores";

export function StoreTable({ store, dict, locale }: { store: Store; dict: Dictionary; locale: Locale }) {
  const name = store.name[locale] || store.name.en;
  const address = locale === "ja" ? store.addressJa : store.addressEn;
  return (
    <table className="shop-info">
      <tbody>
        <tr><th>{dict.labels.shop}</th><td>{name}</td></tr>
        <tr><th>{dict.labels.address}</th><td>{address}</td></tr>
        <tr><th>{dict.labels.hours}</th><td>{dict.labels.open24}</td></tr>
        {store.id === "asakusa" && <tr><th>{dict.labels.holiday}</th><td>{dict.labels.allYear}</td></tr>}
        <tr><th>{dict.labels.pay}</th><td>{dict.labels.cashless}</td></tr>
        <tr><th>{dict.labels.eat}</th><td>{dict.labels.eatIn}</td></tr>
        {store.id === "asakusa" && (
          <tr>
            <th>{dict.labels.contact}</th>
            <td>
              <a href={store.instagramUrl}>{store.instagram}</a>
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
