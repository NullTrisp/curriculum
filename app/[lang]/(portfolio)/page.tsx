import Profile from "../_components/Profile";
import Experience from "../_components/Experience";
import Education from "../_components/Education";
import Footer from "../_components/Footer";
import { getDictionary, Locale } from "../dictionaries";
import Skills from "../_components/Skills";
import Projects from "../_components/Projects";

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <>
      <main className="flex-1 p-6 md:p-12 max-w-5xl mx-auto w-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": dictionary.profile.name,
              "jobTitle": dictionary.profile.position,
              "url": "https://nicolas-calvache.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Santander",
                "addressRegion": "Cantabria",
                "addressCountry": "ES"
              },
              "sameAs": [
                dictionary.data.linkedin,
                dictionary.data.github
              ]
            })
          }}
        />
        <Profile dictionary={dictionary} />
        <div className="h-px w-full bg-border-color mb-20 flex items-center justify-center">
          <div className="bg-mainframe-bg px-4 text-[10px] font-mono text-border-color tracking-widest">SCROLL_FOR_DATA</div>
        </div>
        <Experience dictionary={dictionary} />
        <Education dictionary={dictionary} />
        <Skills dictionary={dictionary} />
        <Projects dictionary={dictionary} />
      </main>
      <Footer dictionary={dictionary} />
    </>
  );
}
