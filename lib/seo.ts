export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://weshanuholdings.co.za";
export function meta(title: string, description: string, path: string) {
  return { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, siteName: "Weshanu Holdings", locale: "en_ZA", type: "website" as const } };
}
