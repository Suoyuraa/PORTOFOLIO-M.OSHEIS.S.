"use client";
import { usePortfolio } from "@/lib/usePortfolio";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import Skills from "@/components/Skills";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Urutan bagian di halaman. Mau pindah urutan? Pindahkan barisnya saja.
export default function Home() {
  const { data } = usePortfolio();
  return (
    <>
      <Navbar name={data.profile.name} cvUrl={data.profile.cvUrl} />
      <main>
        <Hero profile={data.profile} />
        <Projects items={data.projects} />
        <Skills items={data.skills} />
        <Certificates items={data.certificates} />
        <Testimonials items={data.testimonials} />
        <Contact profile={data.profile} />
      </main>
      <Footer profile={data.profile} />
    </>
  );
}
