import Profile from "./_components/Profile";
import Experience from "./_components/Experience";
import Projects from "./_components/Projects";
import Contact from "./_components/Contact";
import Footer from "./_components/Footer";

export default function Home({ params }: { params: Promise<any> }) {
  return (
    <>
      <main className="flex-1 p-6 md:p-12 max-w-5xl mx-auto w-full">
        <Profile params={params} />
        <div className="h-px w-full bg-border-color mb-20 flex items-center justify-center">
          <div className="bg-mainframe-bg px-4 text-[10px] font-mono text-border-color tracking-widest">SCROLL_FOR_DATA</div>
        </div>
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
