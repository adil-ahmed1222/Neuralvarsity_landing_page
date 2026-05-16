import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";

const About = dynamic(
  () => import("@/components/sections/About").then((m) => m.About),
  { loading: () => <SectionLoader /> }
);
const Programs = dynamic(
  () => import("@/components/sections/Programs").then((m) => m.Programs),
  { loading: () => <SectionLoader /> }
);
const WhyChoose = dynamic(
  () => import("@/components/sections/WhyChoose").then((m) => m.WhyChoose),
  { loading: () => <SectionLoader /> }
);
const RegistrationForm = dynamic(
  () =>
    import("@/components/sections/RegistrationForm").then(
      (m) => m.RegistrationForm
    ),
  { loading: () => <SectionLoader /> }
);
const FinalCTA = dynamic(
  () => import("@/components/sections/FinalCTA").then((m) => m.FinalCTA),
  { loading: () => <SectionLoader /> }
);
const Footer = dynamic(
  () => import("@/components/sections/Footer").then((m) => m.Footer),
  { loading: () => <SectionLoader /> }
);

function SectionLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-6 w-6 animate-spin rounded-full border border-white/10 border-t-white/50" />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Programs />
      <WhyChoose />
      <RegistrationForm />
      <FinalCTA />
      <Footer />
    </main>
  );
}
