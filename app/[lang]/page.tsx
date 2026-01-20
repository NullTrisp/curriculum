import Profile from "./_components/Profile";
import Experience from "./_components/Experience";
import Education from "./_components/Education";
import Contact from "./_components/Contact";
import Footer from "./_components/Footer";
import { getDictionary } from "./dictionaries";
import Skills from "./_components/Skills";

export default async function Home({ params }: { params: Promise<any> }) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);

  return (
    <>
      <main className="flex-1 p-6 md:p-12 max-w-5xl mx-auto w-full">
        <Profile dictionary={dictionary} />
        <div className="h-px w-full bg-border-color mb-20 flex items-center justify-center">
          <div className="bg-mainframe-bg px-4 text-[10px] font-mono text-border-color tracking-widest">SCROLL_FOR_DATA</div>
        </div>
        <Experience dictionary={dictionary} />
        <Education dictionary={dictionary} />
        <Skills dictionary={dictionary} />
        {/* <Contact dictionary={dictionary} /> */}
      </main>
      <Footer dictionary={dictionary} />
    </>
  );
}
