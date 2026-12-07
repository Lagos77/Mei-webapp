import type { Route } from "./+types/home";
import { Topbar } from "~/components/Topbar/Topbar";
import { Hero } from "../pages/Home/components/Hero/Hero";
import { Mission } from "~/pages/Home/components/Mission/Mission";
import { Meetings } from "~/pages/Home/components/Meetings/Meetings";
import { Donation } from "~/pages/Home/components/Donation/Donation";
import { Social } from "~/pages/Home/components/Social/Social";
import { NewHere } from "~/pages/Home/components/NewHere/NewHere";
import { Contact } from "~/pages/Home/components/Contact/Contact";
import { Footer } from "~/components/Footer/Footer";

export function meta({}: Route.MetaArgs) {
  const title = "Misión Evangélica Internacional";
  const description =
    "Iglesia en Hägersten, Estocolmo. Dios te está esperando. Servicio domingo 11:00.";

  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: "https://iemsweden.com/og-image.jpg" },
    { property: "og:url", content: "https://iemsweden.com/" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export default function Home() {
  return (
    <>
      <Topbar />
      <Hero />
      <Mission />
      <Meetings />
      <Social />
      <Donation />
      <NewHere />
      <Contact />
      <Footer />
    </>
  );
}
