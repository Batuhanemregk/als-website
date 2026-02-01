import { setRequestLocale } from "next-intl/server";
import { GalleryGrid } from "./gallery-grid";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <GalleryGrid />;
}
