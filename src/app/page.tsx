import { Suspense } from "react";
import JuwaAcademyApp from "@/components/JuwaAcademyApp";
import { getSiteContent } from "@/lib/contentStore";

async function HomeContent() {
  const siteContent = await getSiteContent();
  return <JuwaAcademyApp siteContent={siteContent} />;
}

export default function Home() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent />
    </Suspense>
  );
}
