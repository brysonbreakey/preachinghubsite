import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ChurchesPage } from "@/components/churches/ChurchesPage";

const title = "Preaching Coaching for Churches | PreachingHub";
const description =
  "Build a preaching team you can trust. Give your church proven sermon preparation systems, preaching training, feedback tools and expert coaching with PreachingHub Church Partnerships.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/churches" },
  openGraph: { title, description, url: "/churches", siteName: "PreachingHub", type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 623 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
};

export default function Page() {
  return (
    <>
      <Navbar />
      <ChurchesPage />
      <Footer />
    </>
  );
}
